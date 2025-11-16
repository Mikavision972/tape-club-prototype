import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layout from '../components/Layout';
import PrimaryButton from '../components/PrimaryButton';
import { supabase } from '../lib/supabase';
import { useCurrentUserProfile } from '../hooks/useCurrentUserProfile';
import type { Event } from '@tape-club/shared';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'EventDetail'>;

const EventDetailScreen: React.FC<Props> = ({ route }) => {
  const { eventId } = route.params;
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const { profile } = useCurrentUserProfile();

  useEffect(() => {
    const fetchEvent = async () => {
      const { data } = await supabase
        .from('events')
        .select('*')
        .eq('id', eventId)
        .single();
      setEvent((data as Event) ?? null);
    };
    fetchEvent();
  }, [eventId]);

  const handleGuestlistRequest = async () => {
    if (!profile) {
      Alert.alert('Connexion requise', 'Connecte-toi pour demander la guestlist.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.from('guestlist_requests').insert({
      user_id: profile.id,
      event_id: eventId
    });
    setLoading(false);
    if (error) {
      Alert.alert('Erreur', error.message);
    } else {
      Alert.alert(
        'Demande envoyée',
        'Ta demande de guestlist a été transmise à l’équipe du club.'
      );
    }
  };

  if (!event) {
    return (
      <Layout>
        <Text style={styles.loading}>Chargement de l’événement...</Text>
      </Layout>
    );
  }

  return (
    <Layout>
      <View style={styles.container}>
        <Text style={styles.name}>{event.name}</Text>
        <Text style={styles.meta}>
          {event.location} • {new Date(event.start_at).toLocaleString()}
        </Text>

        {event.description ? (
          <Text style={styles.description}>{event.description}</Text>
        ) : null}

        <View style={styles.footer}>
          <PrimaryButton
            label="Demander la guestlist"
            onPress={handleGuestlistRequest}
            loading={loading}
          />
        </View>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  name: {
    color: '#F5F5F7',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6
  },
  meta: {
    color: '#9FA1B5',
    fontSize: 13,
    marginBottom: 16
  },
  description: {
    color: '#C3C6D8',
    fontSize: 14
  },
  footer: {
    marginTop: 'auto'
  },
  loading: {
    color: '#9FA1B5',
    textAlign: 'center',
    marginTop: 40
  }
});

export default EventDetailScreen;


