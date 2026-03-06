"use client";

import dynamic from "next/dynamic";

const DashboardMockup = dynamic(() => import("./DashboardMockup"), {
  ssr: false,
});

export default function DashboardMockupWrapper() {
  return <DashboardMockup />;
}
