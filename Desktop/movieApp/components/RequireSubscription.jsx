
"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "@/lib/api";

export default function RequireSubscription({ children }) {
  const { user } = useUser();
  const router = useRouter();
  const [hasSubscription, setHasSubscription] = useState(false);

  useEffect(() => {
    const checkSubscription = async () => {
      const res = await axios.get("/subscription/status");
      setHasSubscription(res.data?.active);
      if (!res.data?.active) router.push("/subscription");
    };
    checkSubscription();
  }, []);

  return hasSubscription ? children : null;
}
