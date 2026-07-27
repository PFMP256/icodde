import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAccounts } from '@/hooks/useAccounts';
import { formatCurrency } from '@/utils/formatCurrency';

interface AccountDetailProps {
  accountId: number;
}

interface DetailRowProps {
  label: string;
  value: string;
}

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <View>
      <Text>{label}</Text>
      <Text selectable>{value}</Text>
    </View>
  );
}

export default function AccountDetail({ accountId }: AccountDetailProps) {
  const { accounts, error, isLoading, retry } = useAccounts();
  const account = accounts.find((item) => item.id === accountId);

  if (isLoading) {
    return (
      <SafeAreaView edges={['bottom']}>
        <ActivityIndicator size="large" />
        <Text>Consultando detalle…</Text>
      </SafeAreaView>
    );
  }

  if (error || !account) {
    return (
      <SafeAreaView edges={['bottom']}>
        <Text>{error ? 'No pudimos cargar el detalle' : 'Cuenta no encontrada'}</Text>
        <Text>{error ?? 'La cuenta solicitada no está disponible.'}</Text>
        {error ? (
          <Pressable accessibilityRole="button" onPress={() => void retry()}>
            <Text>Reintentar</Text>
          </Pressable>
        ) : null}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['bottom']}>
      <Text>Detalle de cuenta</Text>
      <View>
        <DetailRow label="Número" value={account.number} />
        <DetailRow label="Tipo" value={account.type} />
        <DetailRow label="Saldo" value={formatCurrency(account.balance)} />
      </View>
    </SafeAreaView>
  );
}
