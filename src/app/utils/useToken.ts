import { useSelector } from "react-redux";
import type { RootState } from '@/lib/store'

export function useToken() {
  const token = useSelector((state: RootState) => state.auth.token);
  return token;
}