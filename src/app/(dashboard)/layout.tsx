import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import SessionExpiryChecker from "@/components/layout/session-expiry-checker";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <SessionExpiryChecker />
      <div className="fixed left-0 top-0 bottom-0 w-64 z-40">
        <Sidebar />
      </div>

      <div className="flex flex-col flex-1 ml-64">
        <div className="fixed top-0 left-64 right-0 z-30 bg-white">
          <Header />
        </div>
        <main className="pt-16 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

