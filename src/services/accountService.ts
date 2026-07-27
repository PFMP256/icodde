import type { Account } from '@/models/Account';

export class AccountServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AccountServiceError';
  }
}

function getAccountsUrl() {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '') ?? '';
  return `${baseUrl}/api/accounts`;
}

function isAccount(value: unknown): value is Account {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const account = value as Record<string, unknown>;

  return (
    typeof account.id === 'number' &&
    Number.isFinite(account.id) &&
    typeof account.number === 'string' &&
    account.number.length > 0 &&
    typeof account.type === 'string' &&
    account.type.length > 0 &&
    typeof account.balance === 'number' &&
    Number.isFinite(account.balance)
  );
}

export async function getAccounts(signal?: AbortSignal): Promise<Account[]> {
  let response: Response;

  try {
    response = await fetch(getAccountsUrl(), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error;
    }

    throw new AccountServiceError('No fue posible conectar con el servicio de cuentas.');
  }

  if (!response.ok) {
    throw new AccountServiceError(`El servicio respondió con el código ${response.status}.`);
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new AccountServiceError('El servicio devolvió una respuesta inválida.');
  }

  if (!Array.isArray(data) || !data.every(isAccount)) {
    throw new AccountServiceError('La información de las cuentas no tiene el formato esperado.');
  }

  return data;
}
