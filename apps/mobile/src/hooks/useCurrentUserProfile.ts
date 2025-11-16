import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Profile, Membership } from '@tape-club/shared';

interface UseCurrentUserProfileResult {
  loading: boolean;
  profile: Profile | null;
  membership: Membership | null;
  error: string | null;
}

export const useCurrentUserProfile = (): UseCurrentUserProfileResult => {
  const [state, setState] = useState<UseCurrentUserProfileResult>({
    loading: true,
    profile: null,
    membership: null,
    error: null
  });

  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      setState((s) => ({ ...s, loading: true }));
      const {
        data: { user },
        error: userError
      } = await supabase.auth.getUser();

      if (userError || !user) {
        if (!isMounted) return;
        setState({
          loading: false,
          profile: null,
          membership: null,
          error: userError?.message ?? null
        });
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      const { data: membership, error: membershipError } = await supabase
        .from('memberships')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .order('started_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!isMounted) return;

      if (profileError) {
        setState({
          loading: false,
          profile: null,
          membership: null,
          error: profileError.message
        });
        return;
      }

      setState({
        loading: false,
        profile: profile as Profile,
        membership: (membership ?? null) as Membership | null,
        error: membershipError?.message ?? null
      });
    };

    fetchProfile();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, _session) => {
      fetchProfile();
    });

    return () => {
      isMounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return state;
};


