export type MembershipTier = 'standard' | 'vip';

export type MembershipStatus = 'active' | 'pending' | 'cancelled';

export type GuestlistStatus = 'pending' | 'approved' | 'rejected';

export interface Profile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Membership {
  id: string;
  user_id: string;
  tier: MembershipTier;
  status: MembershipStatus;
  started_at: string;
  ends_at: string | null;
  created_at: string;
}

export interface Event {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  start_at: string;
  end_at: string | null;
  capacity: number | null;
  created_at: string;
}

export interface GuestlistRequest {
  id: string;
  user_id: string;
  event_id: string;
  status: GuestlistStatus;
  created_at: string;
}

export interface Checkin {
  id: string;
  user_id: string;
  event_id: string;
  checked_in_at: string;
}

export interface Partner {
  id: string;
  name: string;
  description: string | null;
  address: string | null;
  website: string | null;
  created_at: string;
}

export interface Perk {
  id: string;
  partner_id: string;
  title: string;
  description: string | null;
  tier_required: MembershipTier;
  is_active: boolean;
  created_at: string;
}


