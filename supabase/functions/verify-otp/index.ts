import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { phone_number, code } = await req.json();

    if (!phone_number || !code) {
      return new Response(
        JSON.stringify({ error: "Phone number and OTP code are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Find valid OTP
    const { data: otpRecord, error: otpError } = await supabase
      .from("otp_codes")
      .select("id, expires_at")
      .eq("phone_number", phone_number.trim())
      .eq("code", code.trim())
      .eq("verified", false)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (otpError || !otpRecord) {
      return new Response(
        JSON.stringify({ error: "Invalid OTP code" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check expiry
    if (new Date(otpRecord.expires_at) < new Date()) {
      return new Response(
        JSON.stringify({ error: "OTP has expired. Please request a new one." }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Mark OTP as verified
    await supabase
      .from("otp_codes")
      .update({ verified: true })
      .eq("id", otpRecord.id);

    // Get patient info
    const { data: patient } = await supabase
      .from("patients")
      .select("id, name, phone_number")
      .eq("phone_number", phone_number.trim())
      .single();

    if (!patient) {
      return new Response(
        JSON.stringify({ error: "Patient not found" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get reports
    const { data: reports } = await supabase
      .from("reports")
      .select("id, test_name, status, upload_date, report_file_url")
      .eq("patient_id", patient.id)
      .order("upload_date", { ascending: false });

    // Generate signed URLs for ready reports
    const reportsWithUrls = await Promise.all(
      (reports || []).map(async (report) => {
        let download_url = null;
        if (report.status === "ready" && report.report_file_url) {
          const { data } = await supabase.storage
            .from("reports")
            .createSignedUrl(report.report_file_url, 3600); // 1 hour
          download_url = data?.signedUrl || null;
        }
        return {
          id: report.id,
          test_name: report.test_name,
          status: report.status,
          upload_date: report.upload_date,
          download_url,
        };
      })
    );

    return new Response(
      JSON.stringify({
        success: true,
        patient: { name: patient.name, phone_number: patient.phone_number },
        reports: reportsWithUrls,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid request" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
