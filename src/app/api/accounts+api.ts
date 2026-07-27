import type { Account } from '@/models/Account';

const accounts: Account[] = [
  {
    id: 1,
    number: '1234567890',
    type: 'Cuenta Débito',
    balance: 24580.3,
  },
  {
    id: 2,
    number: '9988776655',
    type: 'Cuenta Ahorro',
    balance: 1200.5,
  },
];

export function GET() {
  return Response.json(accounts);
}
