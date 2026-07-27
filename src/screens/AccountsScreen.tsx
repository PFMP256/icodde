import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import AccountCard from '@/components/AccountCard';
import { useAccounts } from '@/hooks/useAccounts';
import type { Account } from '@/models/Account';

function AccountSeparator() {
  return <Text accessible={false}>────────────────────────────────────────</Text>;
}

export default function AccountsScreen() {
  const router = useRouter();
  const { accounts, error, isLoading, isRefreshing, refresh, retry } = useAccounts();

  const openAccount = useCallback(
    (account: Account) => {
      router.push({
        pathname: '/account/[id]',
        params: {
          id: String(account.id),
        },
      });
    },
    [router],
  );

  const renderAccount = useCallback(
    ({ item }: ListRenderItemInfo<Account>) => (
      <AccountCard account={item} onPress={openAccount} />
    ),
    [openAccount],
  );

  if (isLoading && accounts.length === 0) {
    return (
      <SafeAreaView edges={['top', 'bottom']}>
        <ActivityIndicator size="large" />
        <Text>Consultando cuentas…</Text>
      </SafeAreaView>
    );
  }

  if (error && accounts.length === 0) {
    return (
      <SafeAreaView edges={['top', 'bottom']}>
        <Text>No pudimos cargar tus cuentas</Text>
        <Text>{error}</Text>
        <Pressable accessibilityRole="button" onPress={() => void retry()}>
          <Text>Reintentar</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'bottom']}>
      <FlatList
        data={accounts}
        keyExtractor={(account) => String(account.id)}
        ListEmptyComponent={
          <View>
            <Text>No hay cuentas disponibles</Text>
            <Text>Desliza hacia abajo para volver a consultar.</Text>
          </View>
        }
        ListHeaderComponent={
          <View>
            <Text>Mis cuentas</Text>
            <Text>Consulta tus saldos y movimientos</Text>
            {error ? (
              <View accessibilityRole="alert">
                <Text>{error}</Text>
              </View>
            ) : null}
          </View>
        }
        ItemSeparatorComponent={AccountSeparator}
        onRefresh={() => void refresh()}
        refreshing={isRefreshing}
        renderItem={renderAccount}
      />
    </SafeAreaView>
  );
}
