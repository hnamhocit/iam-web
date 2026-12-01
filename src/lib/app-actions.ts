"use server";


export type SystemApp = {
  id: string;
  name: string;
  url: string;
  icon_url: string | null;
  is_pinned: boolean;
  dock_order: number;
  grid_col: number | null;
  grid_row: number | null;
  created_at?: string;
};

export type UserApp = {
  id: string;
  user_id?: string;
  name: string;
  url: string;
  icon_url: string | null;
  is_pinned: boolean;
  dock_order: number;
  grid_col: number | null;
  grid_row: number | null;
  created_at?: string;
};

const unavailable = () => new Error("Desktop app changes are temporarily unavailable");
export async function addUserApp(_payload: {
  name: string; url: string; icon_url?: string | null; is_pinned?: boolean;
  dock_order?: number; grid_col?: number | null; grid_row?: number | null;
}): Promise<UserApp> { throw unavailable(); }
export async function deleteUserApp(_id: string): Promise<boolean> { throw unavailable(); }
export async function updateUserApp(_id: string, _payload: {
  name?: string; url?: string; icon_url?: string | null; is_pinned?: boolean;
  dock_order?: number; grid_col?: number | null; grid_row?: number | null;
}): Promise<UserApp> { throw unavailable(); }
