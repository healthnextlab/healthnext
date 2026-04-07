export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string
          doctor_id: string | null
          id: string
          patient_name: string
          patient_phone: string
          preferred_date: string
          preferred_time: string
          specialty: string
          status: string
        }
        Insert: {
          created_at?: string
          doctor_id?: string | null
          id?: string
          patient_name: string
          patient_phone: string
          preferred_date: string
          preferred_time: string
          specialty: string
          status?: string
        }
        Update: {
          created_at?: string
          doctor_id?: string | null
          id?: string
          patient_name?: string
          patient_phone?: string
          preferred_date?: string
          preferred_time?: string
          specialty?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          bio: string | null
          clinic_days: string | null
          consultation_fee: number | null
          created_at: string
          experience_years: number
          id: string
          is_active: boolean
          name: string
          photo_url: string | null
          qualification: string
          slug: string
          specialty: string
          timings: string | null
        }
        Insert: {
          bio?: string | null
          clinic_days?: string | null
          consultation_fee?: number | null
          created_at?: string
          experience_years?: number
          id?: string
          is_active?: boolean
          name: string
          photo_url?: string | null
          qualification: string
          slug: string
          specialty: string
          timings?: string | null
        }
        Update: {
          bio?: string | null
          clinic_days?: string | null
          consultation_fee?: number | null
          created_at?: string
          experience_years?: number
          id?: string
          is_active?: boolean
          name?: string
          photo_url?: string | null
          qualification?: string
          slug?: string
          specialty?: string
          timings?: string | null
        }
        Relationships: []
      }
      home_collections: {
        Row: {
          address: string
          area: string
          created_at: string
          full_name: string
          id: string
          phone: string
          preferred_date: string
          preferred_time_slot: string
          selected_tests: string[]
          special_instructions: string | null
          status: string
        }
        Insert: {
          address: string
          area: string
          created_at?: string
          full_name: string
          id?: string
          phone: string
          preferred_date: string
          preferred_time_slot: string
          selected_tests: string[]
          special_instructions?: string | null
          status?: string
        }
        Update: {
          address?: string
          area?: string
          created_at?: string
          full_name?: string
          id?: string
          phone?: string
          preferred_date?: string
          preferred_time_slot?: string
          selected_tests?: string[]
          special_instructions?: string | null
          status?: string
        }
        Relationships: []
      }
      otp_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          phone_number: string
          verified: boolean
        }
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          id?: string
          phone_number: string
          verified?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          phone_number?: string
          verified?: boolean
        }
        Relationships: []
      }
      patients: {
        Row: {
          created_at: string
          id: string
          name: string
          phone_number: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          phone_number: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          phone_number?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          full_name?: string | null
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      quotation_items: {
        Row: {
          id: string
          price: number
          quantity: number
          quotation_id: string
          test_name: string
          test_pricing_id: string
        }
        Insert: {
          id?: string
          price: number
          quantity?: number
          quotation_id: string
          test_name: string
          test_pricing_id: string
        }
        Update: {
          id?: string
          price?: number
          quantity?: number
          quotation_id?: string
          test_name?: string
          test_pricing_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quotation_items_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotation_items_test_pricing_id_fkey"
            columns: ["test_pricing_id"]
            isOneToOne: false
            referencedRelation: "test_pricing"
            referencedColumns: ["id"]
          },
        ]
      }
      quotations: {
        Row: {
          created_at: string
          customer_name: string
          customer_phone: string
          id: string
          quotation_id: string
          salesperson_id: string
          status: string
          total_amount: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          customer_name: string
          customer_phone: string
          id?: string
          quotation_id: string
          salesperson_id: string
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          customer_phone?: string
          id?: string
          quotation_id?: string
          salesperson_id?: string
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          id: string
          patient_id: string
          report_file_url: string | null
          status: string
          test_name: string
          upload_date: string
        }
        Insert: {
          id?: string
          patient_id: string
          report_file_url?: string | null
          status?: string
          test_name: string
          upload_date?: string
        }
        Update: {
          id?: string
          patient_id?: string
          report_file_url?: string | null
          status?: string
          test_name?: string
          upload_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      test_pricing: {
        Row: {
          code: string
          department: string
          discounted_price: number | null
          id: string
          is_active: boolean
          price: number
          test_name: string
          updated_at: string
        }
        Insert: {
          code: string
          department: string
          discounted_price?: number | null
          id?: string
          is_active?: boolean
          price: number
          test_name: string
          updated_at?: string
        }
        Update: {
          code?: string
          department?: string
          discounted_price?: number | null
          id?: string
          is_active?: boolean
          price?: number
          test_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_quotation_id: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "sales" | "reception"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "sales", "reception"],
    },
  },
} as const
