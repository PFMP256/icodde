import { useCallback, useEffect, useRef, useState } from 'react';

import type { Account } from '@/models/Account';
import { AccountServiceError, getAccounts } from '@/services/accountService';

interface UseAccountsResult {
  accounts: Account[];
  error: string | null;
  isLoading: boolean;
  isRefreshing: boolean;
  refresh: () => Promise<void>;
  retry: () => Promise<void>;
}

function getErrorMessage(error: unknown) {
  return error instanceof AccountServiceError
    ? error.message
    : 'Ocurrió un error inesperado al consultar las cuentas.';
}

export function useAccounts(): UseAccountsResult {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);

  const requestAccounts = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const result = await getAccounts(controller.signal);

      if (!controller.signal.aborted) {
        setAccounts(result);
      }
    } catch (requestError) {
      if (controller.signal.aborted) {
        return;
      }

      setError(getErrorMessage(requestError));
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;

    getAccounts(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setAccounts(result);
        }
      })
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
      controllerRef.current?.abort();
    };
  }, []);

  const refresh = useCallback(async () => {
    setError(null);
    setIsRefreshing(true);
    await requestAccounts();
  }, [requestAccounts]);

  const retry = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    await requestAccounts();
  }, [requestAccounts]);

  return {
    accounts,
    error,
    isLoading,
    isRefreshing,
    refresh,
    retry,
  };
}
