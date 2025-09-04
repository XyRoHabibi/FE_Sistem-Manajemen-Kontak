export interface Group {
  id: number;
  name: string;
  created_at?: string;
  updated_at?: string;
}

export interface Contact {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  position?: string;
  notes?: string;
  group_id?: number | null;
  group?: Group | null;
  created_at?: string;
  updated_at?: string;
}
