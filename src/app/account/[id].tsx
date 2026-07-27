import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AccountDetail from '@/screens/AccountDetail';

function getParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function AccountDetailRoute() {
  const params = useLocalSearchParams<{
    id?: string | string[];
  }>();

  const id = Number(getParam(params.id));

  if (!Number.isInteger(id) || id <= 0) {
    return (
      <SafeAreaView>
        <Text>Cuenta no disponible</Text>
        <Text>No fue posible recuperar la información de esta cuenta.</Text>
      </SafeAreaView>
    );
  }

  return <AccountDetail accountId={id} />;
}
