"use client";

import { FormularioLogin } from "@/components/auth/formulario-login";
import { BannerAuth } from "@/components/auth/banner-auth";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Login() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Se já estiver autenticado, redireciona para o início
    if (isAuthenticated) {
      router.push("/inicio");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 p-2 h-screen">
      <BannerAuth />
      <FormularioLogin />
    </div>
  );
}
