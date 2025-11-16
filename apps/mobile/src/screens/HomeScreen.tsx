import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layout from '../components/Layout';
import PrimaryButton from '../components/PrimaryButton';
import { useCurrentUserProfile } from '../hooks/useCurrentUserProfile';
import { supabase } from '../lib/supabase';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { profile, membership } = useCurrentUserProfile();

  const firstName = profile?.first_name ?? 'Membre';
  const tierLabel =
    membership?.tier === 'vip'
      ? 'VIP Member'
      : membership?.tier === 'standard'
      ? 'Member'
      : 'Guest';

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Auth' }]
    });
  };

  return (
    <Layout>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Bienvenue,</Text>
          <Text style={styles.name}>{firstName}</Text>
        </View>
        <View style={styles.tierBadge}>
          <Text style={styles.tierText}>{tierLabel}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Accès rapide</Text>

      <View style={styles.actions}>
        <PrimaryButton
          label="Ma carte de membre"
          onPress={() => navigation.navigate('MemberCard')}
        />
        <PrimaryButton
          label="Événements"
          onPress={() => navigation.navigate('Events')}
          variant="secondary"
        />
        <PrimaryButton
          label="Perks & Avantages"
          onPress={() => navigation.navigate('Perks')}
          variant="secondary"
        />
      </View>

      <View style={styles.footer}>
        <PrimaryButton label="Se déconnecter" onPress={handleLogout} variant="secondary" />
        <Text style={styles.footerHint}>
          Les notifications push seront bientôt disponibles pour te prévenir des nouveaux
          événements et perks. {/* TODO: intégrer expo-notifications et tokens device */}
        </Text>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32
  },
  welcome: {
    color: '#9FA1B5',
    fontSize: 14
  },
  name: {
    color: '#F5F5F7',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4
  },
  tierBadge: {
    backgroundColor: '#0B0D14',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#C89DFF'
  },
  tierText: {
    color: '#C89DFF',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.6
  },
  sectionTitle: {
    color: '#9FA1B5',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12
  },
  actions: {
    marginBottom: 32
  },
  footer: {
    marginTop: 'auto'
  },
  footerHint: {
    marginTop: 12,
    fontSize: 12,
    color: '#6B6E7F'
  }
});

export default HomeScreen;


