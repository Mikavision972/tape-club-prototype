import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layout from '../components/Layout';
import { supabase } from '../lib/supabase';
import type { Event } from '@tape-club/shared';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Events'>;

const EventsScreen: React.FC<Props> = ({ navigation }) => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase
        .from('events')
        .select('*')
        .gte('start_at', new Date().toISOString())
        .order('start_at', { ascending: true });
      setEvents((data ?? []) as Event[]);
    };
    fetchEvents();
  }, []);

  return (
    <Layout>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('EventDetail', { eventId: item.id })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>
              {item.location} • {new Date(item.start_at).toLocaleString()}
            </Text>
            {item.description ? (
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            ) : null}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucun événement à venir pour le moment. Reste connecté, les prochaines dates
            arrivent.
          </Text>
        }
        contentContainerStyle={events.length === 0 && { flex: 1, justifyContent: 'center' }}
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
    borderColor: '#232635',
    marginBottom: 12
  },
  name: {
    color: '#F5F5F7',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  meta: {
    color: '#9FA1B5',
    fontSize: 12,
    marginBottom: 8
  },
  description: {
    color: '#C3C6D8',
    fontSize: 13
  },
  empty: {
    color: '#9FA1B5',
    fontSize: 14,
    textAlign: 'center'
  }
});

export default EventsScreen;


