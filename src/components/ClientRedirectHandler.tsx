"use client"

import { useSelector } from "react-redux";
import type { RootState } from '@/lib/store'
import { useEffect } from "react";
import { useRouter } from 'next/navigation'

export default function ClientRedirectHandler() {
  const token = useSelector((state: RootState) => state.auth.token);
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.push("/dashboard/inicio");
    }
  }, [token, router]);

  return null;
}