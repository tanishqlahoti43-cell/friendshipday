import { getUsersForDashboard, getSettings } from "@/lib/data";
import MembersShell from "@/app/components/members-shell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Choose Your Confession Target · Friendship Day",
  description: "Pick a friend and send them an anonymous confession.",
};

export default async function MembersPage() {
  const users = await getUsersForDashboard();
  const settings = getSettings();

  return (
    <main className="relative min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      {/* Subtle background nebula */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 20% 20%, rgba(79,70,229,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(124,58,237,0.07) 0%, transparent 60%), #04030d",
        }}
      />

      <div className="mx-auto max-w-7xl">
        <MembersShell users={users} revealMode={settings.revealMode} />
      </div>
    </main>
  );
}
