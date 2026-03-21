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
      analytics_events: {
        Row: {
          country: string | null
          created_at: string
          device: string | null
          event_type: string
          id: string
          os: string | null
          resource_id: string | null
          resource_type: string
          source: string | null
          user_id: string
        }
        Insert: {
          country?: string | null
          created_at?: string
          device?: string | null
          event_type: string
          id?: string
          os?: string | null
          resource_id?: string | null
          resource_type: string
          source?: string | null
          user_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          device?: string | null
          event_type?: string
          id?: string
          os?: string | null
          resource_id?: string | null
          resource_type?: string
          source?: string | null
          user_id?: string
        }
        Relationships: []
      }
      earnings: {
        Row: {
          amount: number
          country: string | null
          created_at: string
          id: string
          source_id: string | null
          source_type: string
          user_id: string
        }
        Insert: {
          amount?: number
          country?: string | null
          created_at?: string
          id?: string
          source_id?: string | null
          source_type: string
          user_id: string
        }
        Update: {
          amount?: number
          country?: string | null
          created_at?: string
          id?: string
          source_id?: string | null
          source_type?: string
          user_id?: string
        }
        Relationships: []
      }
      files: {
        Row: {
          ads_enabled: boolean
          created_at: string
          description: string | null
          download_code: string
          downloads: number
          earnings: number
          email_gate: boolean
          expiry_date: string | null
          file_size: number | null
          file_type: string | null
          file_url: string | null
          id: string
          is_active: boolean
          max_downloads: number | null
          name: string
          password: string | null
          thumbnail_url: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          ads_enabled?: boolean
          created_at?: string
          description?: string | null
          download_code: string
          downloads?: number
          earnings?: number
          email_gate?: boolean
          expiry_date?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean
          max_downloads?: number | null
          name: string
          password?: string | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ads_enabled?: boolean
          created_at?: string
          description?: string | null
          download_code?: string
          downloads?: number
          earnings?: number
          email_gate?: boolean
          expiry_date?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean
          max_downloads?: number | null
          name?: string
          password?: string | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      links: {
        Row: {
          clicks: number
          created_at: string
          custom_alias: string | null
          expiry_date: string | null
          id: string
          is_active: boolean
          max_clicks: number | null
          name: string
          og_description: string | null
          og_image: string | null
          og_title: string | null
          original_url: string
          password: string | null
          short_code: string
          tags: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          clicks?: number
          created_at?: string
          custom_alias?: string | null
          expiry_date?: string | null
          id?: string
          is_active?: boolean
          max_clicks?: number | null
          name: string
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          original_url: string
          password?: string | null
          short_code: string
          tags?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          clicks?: number
          created_at?: string
          custom_alias?: string | null
          expiry_date?: string | null
          id?: string
          is_active?: boolean
          max_clicks?: number | null
          name?: string
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          original_url?: string
          password?: string | null
          short_code?: string
          tags?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pages: {
        Row: {
          ads_enabled: boolean
          avatar_url: string | null
          blocks: Json
          cover_image: string | null
          created_at: string
          description: string | null
          font_style: string
          id: string
          is_published: boolean
          name: string
          seo_description: string | null
          seo_title: string | null
          slug: string
          template: string
          theme_color: string
          updated_at: string
          user_id: string
          views: number
        }
        Insert: {
          ads_enabled?: boolean
          avatar_url?: string | null
          blocks?: Json
          cover_image?: string | null
          created_at?: string
          description?: string | null
          font_style?: string
          id?: string
          is_published?: boolean
          name: string
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          template?: string
          theme_color?: string
          updated_at?: string
          user_id: string
          views?: number
        }
        Update: {
          ads_enabled?: boolean
          avatar_url?: string | null
          blocks?: Json
          cover_image?: string | null
          created_at?: string
          description?: string | null
          font_style?: string
          id?: string
          is_published?: boolean
          name?: string
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          template?: string
          theme_color?: string
          updated_at?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      payouts: {
        Row: {
          amount: number
          created_at: string
          id: string
          method: string
          status: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          method: string
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          method?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          country: string | null
          created_at: string
          display_name: string | null
          first_name: string | null
          id: string
          last_name: string | null
          onboarding_completed: boolean
          phone: string | null
          timezone: string | null
          updated_at: string
          use_cases: string[] | null
          username: string | null
          website: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string | null
          id: string
          last_name?: string | null
          onboarding_completed?: boolean
          phone?: string | null
          timezone?: string | null
          updated_at?: string
          use_cases?: string[] | null
          username?: string | null
          website?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          onboarding_completed?: boolean
          phone?: string | null
          timezone?: string | null
          updated_at?: string
          use_cases?: string[] | null
          username?: string | null
          website?: string | null
        }
        Relationships: []
      }
      qr_codes: {
        Row: {
          bg_color: string
          color: string
          created_at: string
          frame_text: string | null
          id: string
          is_dynamic: boolean
          logo_url: string | null
          name: string
          scans: number
          style: string
          target_type: string
          target_url: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          bg_color?: string
          color?: string
          created_at?: string
          frame_text?: string | null
          id?: string
          is_dynamic?: boolean
          logo_url?: string | null
          name: string
          scans?: number
          style?: string
          target_type?: string
          target_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bg_color?: string
          color?: string
          created_at?: string
          frame_text?: string | null
          id?: string
          is_dynamic?: boolean
          logo_url?: string | null
          name?: string
          scans?: number
          style?: string
          target_type?: string
          target_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_file_downloads: {
        Args: { file_id: string }
        Returns: undefined
      }
      increment_link_clicks: { Args: { link_id: string }; Returns: undefined }
      increment_page_views: { Args: { page_id: string }; Returns: undefined }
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
    Enums: {},
  },
} as const
