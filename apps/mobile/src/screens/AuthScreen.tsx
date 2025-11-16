import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PrimaryButton from '../components/PrimaryButton';
import Layout from '../components/Layout';
import { supabase } from '../lib/supabase';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

const AuthScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }]
        });
      }
    };
    checkSession();
  }, [navigation]);

  const handleLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      Alert.alert('Connexion impossible', error.message);
      return;
    }
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }]
    });
  };

  return (
    <Layout scroll={false}>
      <View style={styles.container}>
        <Text style={styles.logo}>Tape Club</Text>
        <Text style={styles.subtitle}>Accès membres</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#6B6E7F"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#6B6E7F"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <PrimaryButton
            label="Se connecter"
            onPress={handleLogin}
            loading={loading}
          />

          <Text style={styles.hint}>
            Les accès sont gérés par l’équipe du club. Utilise l’email associé à ton
            membership.
          </Text>
        </View>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center'
  },
  logo: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F5F5F7',
    textAlign: 'center',
    letterSpacing: 4,
    textTransform: 'uppercase'
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#9FA1B5',
    textAlign: 'center'
  },
  form: {
    marginTop: 40
  },
  label: {
    color: '#9FA1B5',
    marginBottom: 6,
    fontSize: 14
  },
  input: {
    backgroundColor: '#0B0D14',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#F5F5F7',
    borderWidth: 1,
    borderColor: '#1F2230',
    marginBottom: 16
  },
  hint: {
    marginTop: 12,
    fontSize: 12,
    color: '#6B6E7F'
  }
});

export default AuthScreen;


