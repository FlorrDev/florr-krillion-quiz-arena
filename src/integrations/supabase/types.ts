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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      kr_mod_sessions: {
        Row: {
          expires_at: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          token_hash: string
        }
        Update: {
          expires_at?: string
          token_hash?: string
        }
        Relationships: []
      }
      kr_quizzes: {
        Row: {
          author: string
          created_at: string
          creator_hash: string | null
          id: string
          official: boolean
          plays: number
          questions: NonNullable<Json>
          release_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author: string
          created_at?: string
          creator_hash?: string | null
          id?: string
          official?: boolean
          plays?: number
          questions: NonNullable<Json>
          release_at?: string
          title: string
        }
        Update: {
          author?: string
          created_at?: string
          creator_hash?: string | null
          id?: string
          official?: boolean
          plays?: number
          questions?: NonNullable<Json>
          release_at?: string
          title?: string
        }
        Relationships: []
      }
      kr_runs: {
        Row: {
          browser_hash: string
          id: string
          locked: boolean
          question_index: number
          question_started: string
          quiz_id: string
          results: NonNullable<Json>
          submitted: boolean
        }
        ComputedFields: never
        Insert: {
          browser_hash: string
          id?: string
          locked?: boolean
          question_index?: number
          question_started?: string
          quiz_id: string
          results?: NonNullable<Json>
          submitted?: boolean
        }
        Update: {
          browser_hash?: string
          id?: string
          locked?: boolean
          question_index?: number
          question_started?: string
          quiz_id?: string
          results?: NonNullable<Json>
          submitted?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "kr_runs_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "kr_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      kr_scores: {
        Row: {
          browser_hash: string
          created_at: string
          id: string
          name: string
          quiz_id: string
          score: number
        }
        ComputedFields: never
        Insert: {
          browser_hash: string
          created_at?: string
          id?: string
          name: string
          quiz_id: string
          score: number
        }
        Update: {
          browser_hash?: string
          created_at?: string
          id?: string
          name?: string
          quiz_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "kr_scores_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "kr_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      kr_themes: {
        Row: {
          created_at: string
          id: string
          name: string
          path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          path: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          path?: string
        }
        Relationships: []
      }
      kr_uploads: {
        Row: {
          expires_at: string
          ticket: string
        }
        ComputedFields: never
        Insert: {
          expires_at?: string
          ticket?: string
        }
        Update: {
          expires_at?: string
          ticket?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      kr_game: { Args: { action: string; payload?: Json }; Returns: Json }
      kr_hash: { Args: { v: string }; Returns: string }
      kr_is_mod: { Args: { t: string }; Returns: boolean }
      kr_prepare_questions: { Args: { qs: Json }; Returns: Json }
      kr_release: { Args: Record<PropertyKey, never>; Returns: undefined }
      kr_theme_readable: { Args: { p: string }; Returns: boolean }
      kr_upload_allowed: { Args: { p: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
