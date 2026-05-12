export type LeadStatus = "new" | "reviewed" | "contacted" | "follow_up" | "closed";

export type ContactType = "call" | "email" | "in_person" | "other";

export type ContactAttempt = {
  id: string;
  lead_id: string;
  contact_type: ContactType;
  notes: string | null;
  contacted_at: string;
  created_at: string;
};

export type Lead = {
  id: string;
  google_place_id: string;
  name: string;
  address: string;
  phone: string | null;
  category: string | null;
  google_maps_url: string | null;
  website_status: "No Website Listed";
  status: LeadStatus;
  notes: string | null;
  last_checked_at: string;
  created_at: string;
  updated_at: string;
  contacts: ContactAttempt[];
};

export type SearchResult = {
  place_id: string;
  name: string;
  address: string;
  phone: string | null;
  category: string | null;
  google_maps_url: string | null;
  website_status: "No Website Listed";
};
