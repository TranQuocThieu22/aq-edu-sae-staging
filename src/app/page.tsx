'use client'
import MyBoxesBackground from "@/components/Aceternity/BoxesBackground/MyBoxesBackground";
import { useS_Authenticate } from "@/stores/useS_Authenticate";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter()
  const S0Auth = useS_Authenticate()
  useEffect(() => {
    if (S0Auth.token == "") {
      router.push("/auth/login")
      return
    }
    router.push("/admin/dashboard")

  }, [S0Auth.token])


  return (
    <MyBoxesBackground></MyBoxesBackground>
  );
}
