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
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Verify user
    const supabaseUser = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: claimsData, error: claimsError } = await supabaseUser.auth.getClaims(
      authHeader.replace("Bearer ", "")
    );
    if (claimsError || !claimsData?.claims) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const userId = claimsData.claims.sub;

    // Use service role for DB operations
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Check role
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .in("role", ["sales", "admin"]);

    if (!roleData || roleData.length === 0) {
      return new Response(
        JSON.stringify({ error: "Insufficient permissions" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { customer_name, customer_phone, items } = await req.json();

    if (!customer_name || !customer_phone || !items || items.length === 0) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Generate quotation ID
    const { data: qidData, error: qidError } = await supabase.rpc("generate_quotation_id");
    if (qidError) {
      return new Response(
        JSON.stringify({ error: "Failed to generate quotation ID" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const quotationId = qidData;
    const totalAmount = items.reduce(
      (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
      0
    );

    // Create quotation
    const { data: quotation, error: quotationError } = await supabase
      .from("quotations")
      .insert({
        quotation_id: quotationId,
        salesperson_id: userId,
        customer_name: customer_name.trim(),
        customer_phone: customer_phone.trim(),
        total_amount: totalAmount,
        status: "pending",
      })
      .select("id")
      .single();

    if (quotationError) {
      return new Response(
        JSON.stringify({ error: "Failed to create quotation", details: quotationError.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Insert quotation items
    const itemInserts = items.map((item: { test_pricing_id: string; test_name: string; price: number; quantity: number }) => ({
      quotation_id: quotation.id,
      test_pricing_id: item.test_pricing_id,
      test_name: item.test_name,
      price: item.price,
      quantity: item.quantity || 1,
    }));

    const { error: itemsError } = await supabase
      .from("quotation_items")
      .insert(itemInserts);

    if (itemsError) {
      return new Response(
        JSON.stringify({ error: "Failed to save quotation items" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get salesperson name
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("user_id", userId)
      .single();

    return new Response(
      JSON.stringify({
        success: true,
        quotation_id: quotationId,
        total_amount: totalAmount,
        salesperson_name: profile?.full_name || "Unknown",
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Invalid request" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
