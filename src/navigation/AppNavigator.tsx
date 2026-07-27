import { Stack } from 'expo-router';

export default function AppNavigator() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false, title: 'Mis cuentas' }} />
      <Stack.Screen name="account/[id]" options={{ title: 'Detalle de cuenta' }} />
    </Stack>
  );
}
