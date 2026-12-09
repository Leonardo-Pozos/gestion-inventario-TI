"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();

    router.refresh();
    router.push("/auth/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded p-2 text-left text-red-600 hover:bg-red-50"
    >
      Cerrar sesión
    </button>
  );
}