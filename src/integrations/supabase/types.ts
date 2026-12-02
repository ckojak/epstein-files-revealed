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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ad_requests: {
        Row: {
          accepted_at: string
          asset_path: string
          contracted_days: number | null
          created_at: string
          destination_url: string
          email: string
          empresa: string
          ends_at: string | null
          id: string
          instagram: string
          ip: unknown
          management_token_hash: string
          media_seconds: number | null
          payment_status: string
          plano: string
          responsavel: string
          starts_at: string | null
          status: string
          terms_version: string
          user_agent: string | null
          video_checked: boolean
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          asset_path: string
          contracted_days?: number | null
          created_at?: string
          destination_url: string
          email: string
          empresa: string
          ends_at?: string | null
          id?: string
          instagram: string
          ip?: unknown
          management_token_hash: string
          media_seconds?: number | null
          payment_status?: string
          plano: string
          responsavel: string
          starts_at?: string | null
          status?: string
          terms_version: string
          user_agent?: string | null
          video_checked?: boolean
          whatsapp: string
        }
        Update: {
          accepted_at?: string
          asset_path?: string
          contracted_days?: number | null
          created_at?: string
          destination_url?: string
          email?: string
          empresa?: string
          ends_at?: string | null
          id?: string
          instagram?: string
          ip?: unknown
          management_token_hash?: string
          media_seconds?: number | null
          payment_status?: string
          plano?: string
          responsavel?: string
          starts_at?: string | null
          status?: string
          terms_version?: string
          user_agent?: string | null
          video_checked?: boolean
          whatsapp?: string
        }
        Relationships: []
      }
      configuracoes_pagamento: {
        Row: {
          id: number
          preco: number
          produto_id: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          preco: number
          produto_id: string
        }
        Update: {
          id?: number
          preco?: number
          produto_id?: string
        }
        Relationships: []
      }
      course_progress: {
        Row: {
          aula_id: string
          created_at: string
          curso_slug: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aula_id: string
          created_at?: string
          curso_slug: string
          user_id: string
        }
        Update: {
          aula_id?: string
          created_at?: string
          curso_slug?: string
          user_id?: string
        }
        Relationships: []
      }
      news_cache: {
        Row: {
          id: string
          payload: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          payload: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          id?: string
          payload?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          access_token_hash: string | null
          ad_id: string | null
          amount: number
          created_at: string
          email: string
          email_access_token_hash: string | null
          email_sent: boolean
          id: string
          mercadopago_payment_id: string | null
          mercadopago_preference_id: string | null
          origin: string | null
          product: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token_hash?: string | null
          ad_id?: string | null
          amount?: number
          created_at?: string
          email: string
          email_access_token_hash?: string | null
          email_sent?: boolean
          id?: string
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          origin?: string | null
          product?: string
          status?: string
          updated_at?: string
        }
        Update: {
          access_token_hash?: string | null
          ad_id?: string | null
          amount?: number
          created_at?: string
          email?: string
          email_access_token_hash?: string | null
          email_sent?: boolean
          id?: string
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          origin?: string | null
          product?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      speaker_applications: {
        Row: {
          accepted_at: string
          asset_path: string
          bio: string
          created_at: string
          duracao: string
          email: string
          id: string
          instagram: string
          ip: unknown
          nome: string
          status: string
          tema: string
          terms_version: string
          user_agent: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          asset_path: string
          bio: string
          created_at?: string
          duracao?: string
          email: string
          id?: string
          instagram: string
          ip?: unknown
          nome: string
          status?: string
          tema: string
          terms_version: string
          user_agent?: string | null
          whatsapp: string
        }
        Update: {
          accepted_at?: string
          asset_path?: string
          bio?: string
          created_at?: string
          duracao?: string
          email?: string
          id?: string
          instagram?: string
          ip?: unknown
          nome?: string
          status?: string
          tema?: string
          terms_version?: string
          user_agent?: string | null
          whatsapp?: string
        }
        Relationships: []
      }
      sponsors: {
        Row: {
          created_at: string
          id: string
          instagram: string
          logo: string
          nome: string
          official: boolean
          status: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          instagram: string
          logo?: string
          nome: string
          official?: boolean
          status?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          instagram?: string
          logo?: string
          nome?: string
          official?: boolean
          status?: string
          url?: string
        }
        Relationships: []
      }
      student_profiles: {
        Row: {
          created_at: string
          email: string
          nome: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          nome?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          nome?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      submission_uploads: {
        Row: {
          asset_path: string
          consumed: boolean
          created_at: string
          id: string
          kind: string
          mime: string
          size: number
        }
        ComputedFields: never
        Insert: {
          asset_path: string
          consumed?: boolean
          created_at?: string
          id?: string
          kind: string
          mime: string
          size: number
        }
        Update: {
          asset_path?: string
          consumed?: boolean
          created_at?: string
          id?: string
          kind?: string
          mime?: string
          size?: number
        }
        Relationships: []
      }
      terms_acceptances: {
        Row: {
          accepted_at: string
          email: string
          id: string
          ip: unknown
          payment_id: string | null
          plano: string
          terms_version: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          email: string
          id?: string
          ip?: unknown
          payment_id?: string | null
          plano: string
          terms_version: string
          user_agent?: string | null
        }
        Update: {
          accepted_at?: string
          email?: string
          id?: string
          ip?: unknown
          payment_id?: string | null
          plano?: string
          terms_version?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "terms_acceptances_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      is_approved_student: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_event_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "admin"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin"],
    },
  },
} as const
