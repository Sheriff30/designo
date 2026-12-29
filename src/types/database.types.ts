/** The part of the shared Supabase project that belongs to this app: the `designo` schema. */
type Tables = {
  messages: {
    Row: { id: string; name: string; email: string; phone: string; body: string; created_at: string; is_read: boolean };
    Insert: never;
    Update: never;
    Relationships: [];
  };
};

type Functions = {
  is_staff: { Args: Record<string, never>; Returns: boolean };
  send_message: { Args: { message_id: string; name: string; email: string; phone: string; body: string }; Returns: undefined };
  set_read: { Args: { message_id: string; read: boolean }; Returns: undefined };
};

export type Database = {
  designo: {
    Tables: Tables;
    Views: Record<string, never>;
    Functions: Functions;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
