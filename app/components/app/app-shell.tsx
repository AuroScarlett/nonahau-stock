import type { ReactNode } from "react";

import { AppSidebar } from "@/components/app/app-sidebar";

export function AppShell({
  children,
  userEmail,
  userName,
}: {
  children: ReactNode;
  userEmail: string;
  userName?: string | null;
}) {
  return (
    <div className="min-h-dvh bg-background">
      <AppSidebar userEmail={userEmail} userName={userName} />
      <main className="min-h-dvh min-w-0 pt-14 lg:pl-60 lg:pt-0">
        <div className="px-4 py-4 sm:px-6 sm:py-6">{children}</div>
      </main>
    </div>
  );
}
