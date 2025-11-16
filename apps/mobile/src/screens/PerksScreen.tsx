import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Layout from '../components/Layout';
import { supabase } from '../lib/supabase';
import type { Perk, Partner } from '@tape-club/shared';
import { useCurrentUserProfile } from '../hooks/useCurrentUserProfile';

type PerkWithPartner = Perk & { partner: Partner | null };

const PerksScreen: React.FC = () => {
  const [perks, setPerks] = useState<PerkWithPartner[]>([]);
  const { membership } = useCurrentUserProfile();

  useEffect(() => {
    const fetchPerks = async () => {
      const { data } = await supabase
        .from('perks')
        .select('*, partners(*)')
        .eq('is_active', true);

      const mapped: PerkWithPartner[] =
        (data ?? []).map((row: any) => ({
          ...(row as Perk),
          partner: row.partners as Partner
        })) ?? [];

      setPerks(mapped);
    };
    fetchPerks();
  }, []);

  const userTier = membership?.tier ?? 'standard';

  return (
    <Layout>
      <FlatList
        data={perks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const unlocked =
            item.tier_required === 'standard' || userTier === 'vip' || item.tier_required === userTier;
          return (
            <View style={[styles.card, !unlocked && styles.cardLocked]}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.partner}>{item.partner?.name}</Text>
              {item.description ? (
                <Text style={styles.description}>{item.description}</Text>
              ) : null}
              <Text style={styles.tier}>
                Tier requis: {item.tier_required === 'vip' ? 'VIP' : 'Standard'}
                {!unlocked ? ' • Non débloqué' : ''}
              </Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucun perk actif pour le moment. Reviens bientôt pour découvrir les prochains
            avantages membres.
          </Text>
        }
        contentContainerStyle={perks.length === 0 && { flex: 1, justifyContent: 'center' }}
      />
    </Layout>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0B0D14',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#272B3A',
    marginBottom: 12
  },
  cardLocked: {
    opacity: 0.5
  },
  title: {
    color: '#F5F5F7',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  partner: {
    color: '#C89DFF',
    fontSize: 13,
    marginBottom: 8
  },
  description: {
    color: '#C3C6D8',
    fontSize: 13,
    marginBottom: 8
  },
  tier: {
    color: '#9FA1B5',
    fontSize: 12
  },
  empty: {
    color: '#9FA1B5',
    fontSize: 14,
    textAlign: 'center'
  }
});

export default PerksScreen;


