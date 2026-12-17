import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { TrackingProvider } from "@/components/tracking/TrackingProvider";
import { supabaseServer } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <TrackingProvider>
      <DashboardLayout
        variant="admin"
        user={{
          email: user.email,
          name: user.user_metadata?.full_name || user.email?.split("@")[0],
        }}
      >
        {children}
      </DashboardLayout>
    </TrackingProvider>
  );
}
