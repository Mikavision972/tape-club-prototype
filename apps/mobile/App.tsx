import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import MemberCardScreen from './src/screens/MemberCardScreen';
import EventsScreen from './src/screens/EventsScreen';
import EventDetailScreen from './src/screens/EventDetailScreen';
import PerksScreen from './src/screens/PerksScreen';

export type RootStackParamList = {
  Auth: undefined;
  Home: undefined;
  MemberCard: undefined;
  Events: undefined;
  EventDetail: { eventId: string };
  Perks: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#05060A',
    card: '#0B0D14',
    text: '#F5F5F7',
    border: '#1F2230',
    primary: '#C89DFF',
    notification: '#C89DFF'
  }
};

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Auth"
        screenOptions={{
          headerStyle: { backgroundColor: '#05060A' },
          headerShadowVisible: false,
          headerTintColor: '#F5F5F7',
          contentStyle: { backgroundColor: '#05060A' }
        }}
      >
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Tape Club' }}
        />
        <Stack.Screen
          name="MemberCard"
          component={MemberCardScreen}
          options={{ title: 'Ma carte de membre' }}
        />
        <Stack.Screen
          name="Events"
          component={EventsScreen}
          options={{ title: 'Événements' }}
        />
        <Stack.Screen
          name="EventDetail"
          component={EventDetailScreen}
          options={{ title: 'Détail de l’événement' }}
        />
        <Stack.Screen
          name="Perks"
          component={PerksScreen}
          options={{ title: 'Perks & Avantages' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


