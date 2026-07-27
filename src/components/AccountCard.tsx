import { Pressable, Text, View } from 'react-native';

import type { Account } from '@/models/Account';
import { formatCurrency } from '@/utils/formatCurrency';

interface AccountCardProps {
  account: Account;
  onPress: (account: Account) => void;
}

export default function AccountCard({ account, onPress }: AccountCardProps) {
  const accountEnding = account.number.slice(-4);

  return (
    <Pressable
      accessibilityHint="Abre la información completa de la cuenta"
      accessibilityLabel={`${account.type}, terminación ${accountEnding}`}
      accessibilityRole="button"
      onPress={() => onPress(account)}>
      <View>
        <Text>Tipo de cuenta</Text>
        <Text>{account.type}</Text>
      </View>
      <View>
        <Text>Terminación</Text>
        <Text>•••• {accountEnding}</Text>
      </View>
      <View>
        <Text>Saldo disponible</Text>
        <Text>{formatCurrency(account.balance)}</Text>
      </View>
      <Text>Ver detalle</Text>
    </Pressable>
  );
}
