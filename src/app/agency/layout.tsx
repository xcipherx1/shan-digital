import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import Shell from "@/components/agency/Shell";
import IdleLogout from "@/components/dialer/IdleLogout";
import { BASE } from "@/lib/agency/constants";

export const metadata: Metadata = {
  title: "Agency Dashboard",
  // A private internal tool. Never index it.
  robots: { index: false, follow: false },
};

/**
 * Admin-only shell for the agency dashboard.
 *
 * Reuses the hardened login and the one-hour idle logout that already exist —
 * there is no new auth here by design (CRM-MASTER §10).
 */
export default async function AgencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect(`/dialer/login?callbackUrl=${BASE}`);
  }
  if (session.user.role !== "admin") {
    redirect("/dialer");
  }

  return (
    <>
      <IdleLogout />
      <Shell userName={session.user.name}>{children}</Shell>
    </>
  );
}
