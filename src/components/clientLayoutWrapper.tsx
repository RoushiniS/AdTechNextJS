"use client";

import dynamic from "next/dynamic";
import React from "react";

const ClientLayout = dynamic(() => import("@/components/ClientLayout"), { ssr: false });

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  return <ClientLayout>{children}</ClientLayout>;
}
