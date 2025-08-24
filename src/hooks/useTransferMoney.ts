import { useMutation } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/store';
import { useToken } from '@/app/utils/useToken';

type TransferBody = {
  amount: number;
  destination: string;
};

export const useTransferMoney = () => {
  const id = useSelector((state: RootState) => state.auth.account?.id);
  const cvu = useSelector((state: RootState) => state.auth.account?.cvu);
  const token = useToken(); 

  return useMutation({
    mutationFn: async ({ amount, destination }: TransferBody) => {
      if (!id || !cvu || !token) throw new Error('Faltan datos de cuenta, CVU o token');

      const body = {
        amount: -Math.abs(amount),
        dated: new Date().toISOString(),
        destination,
      };

      const response = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${id}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `${token}`, 
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error en la transferencia');
      }

      return response.json();
    },
  });
};
