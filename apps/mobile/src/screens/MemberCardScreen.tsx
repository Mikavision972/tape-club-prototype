import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Layout from '../components/Layout';
import { useCurrentUserProfile } from '../hooks/useCurrentUserProfile';

const MemberCardScreen: React.FC = () => {
  const { profile, membership } = useCurrentUserProfile();

  const fullName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(' ') || 'Tape Member';
  const tierLabel =
    membership?.tier === 'vip'
      ? 'VIP'
      : membership?.tier === 'standard'
      ? 'Standard'
      : 'Guest';
  const memberId = profile?.id ?? 'unknown';
  const qrValue = `member:${memberId}`;

  return (
    <Layout scroll={false}>
      <View style={styles.card}>
        <Text style={styles.brand}>Tape Club</Text>
        <Text style={styles.tagline}>Private Members</Text>

        <View style={styles.row}>
          <View style={styles.info}>
            <Text style={styles.label}>Nom</Text>
            <Text style={styles.value}>{fullName}</Text>

            <Text style={styles.label}>Tier</Text>
            <Text style={styles.value}>{tierLabel}</Text>

            <Text style={styles.label}>ID Membre</Text>
            <Text style={styles.valueMuted}>{memberId}</Text>
          </View>
          <View style={styles.avatarWrapper}>
            {profile?.avatar_url ? (
              <Image source={{ uri: profile.avatar_url }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitials}>
                  {profile?.first_name?.[0]}
                  {profile?.last_name?.[0]}
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.qrWrapper}>
          <QRCode value={qrValue} size={140} backgroundColor="transparent" />
        </View>
      </View>

      <Text style={styles.helper}>
        Présente cette carte à l’entrée. Le QR code sera scanné pour enregistrer ton
        check-in sur l’événement en cours.
      </Text>
    </Layout>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0B0D14',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#272B3A'
  },
  brand: {
    color: '#F5F5F7',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 4,
    textTransform: 'uppercase'
  },
  tagline: {
    color: '#9FA1B5',
    fontSize: 12,
    marginTop: 4
  },
  row: {
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center'
  },
  info: {
    flex: 1
  },
  label: {
    color: '#6B6E7F',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.2
  },
  value: {
    color: '#F5F5F7',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12
  },
  valueMuted: {
    color: '#9FA1B5',
    fontSize: 12,
    letterSpacing: 0.6
  },
  avatarWrapper: {
    marginLeft: 16
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 72
  },
  avatarPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 72,
    backgroundColor: '#141726',
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarInitials: {
    color: '#C89DFF',
    fontSize: 22,
    fontWeight: '700'
  },
  qrWrapper: {
    marginTop: 24,
    alignItems: 'center'
  },
  helper: {
    marginTop: 16,
    fontSize: 13,
    color: '#9FA1B5'
  }
});

export default MemberCardScreen;


