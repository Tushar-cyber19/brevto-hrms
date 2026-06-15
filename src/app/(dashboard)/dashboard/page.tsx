import { createClient } from "@/lib/supabase/server";
import { Users, Briefcase, FileText, Award, TrendingUp } from "lucide-react";

interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  totalInterns: number;
  pendingOffers: number;
  userName: string;
}

async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Get total employees
    const { count: totalEmployees } = await supabase
      .from("employees")
      .select("*", { count: "exact", head: true });

    // Get active employees
    const { count: activeEmployees } = await supabase
      .from("employees")
      .select("*", { count: "exact", head: true })
      .eq("status", "ACTIVE");

    // Get total interns
    const { count: totalInterns } = await supabase
      .from("employees")
      .select("*", { count: "exact", head: true })
      .eq("role", "Intern");

    // Get pending offers (if you have an offers table)
    const { count: pendingOffers } = await supabase
      .from("offers")
      .select("*", { count: "exact", head: true })
      .eq("status", "PENDING");

    const userName =
      user?.user_metadata?.first_name && user?.user_metadata?.last_name
        ? `${user.user_metadata.first_name} ${user.user_metadata.last_name}`
        : user?.email?.split("@")[0] || "User";

    return {
      totalEmployees: totalEmployees ?? 0,
      activeEmployees: activeEmployees ?? 0,
      totalInterns: totalInterns ?? 0,
      pendingOffers: pendingOffers ?? 0,
      userName,
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return {
      totalEmployees: 0,
      activeEmployees: 0,
      totalInterns: 0,
      pendingOffers: 0,
      userName: "User",
    };
  }
}

interface RecentEmployee {
  id: string;
  first_name: string;
  last_name: string;
  role: string;
  status: string;
  created_at: string;
}

async function getRecentEmployees(): Promise<RecentEmployee[]> {
  const supabase = await createClient();

  try {
    const { data } = await supabase
      .from("employees")
      .select("id, first_name, last_name, role, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5);

    return (data as RecentEmployee[]) || [];
  } catch (error) {
    console.error("Error fetching recent employees:", error);
    return [];
  }
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  trend?: number;
}

function StatCard({ title, value, icon, color, trend }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-slate-200 hover:shadow-lg transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          {trend && (
            <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> {trend}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
      </div>
    </div>
  );
}

export default async function Dashboard() {
  const stats = await getDashboardStats();
  const recentEmployees = await getRecentEmployees();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800";
      case "COMPLETED":
        return "bg-blue-100 text-blue-800";
      case "SELECTED":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      {/* Greeting Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome back, {stats.userName}! 👋</h1>
        <p className="text-slate-300 mt-2">
          Here's what's happening with your team today.
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Employees"
          value={stats.totalEmployees}
          icon={<Users className="w-6 h-6 text-blue-600" />}
          color="bg-blue-100"
          trend={12}
        />
        <StatCard
          title="Active Employees"
          value={stats.activeEmployees}
          icon={<Briefcase className="w-6 h-6 text-green-600" />}
          color="bg-green-100"
        />
        <StatCard
          title="Total Interns"
          value={stats.totalInterns}
          icon={<Award className="w-6 h-6 text-purple-600" />}
          color="bg-purple-100"
        />
        <StatCard
          title="Pending Offers"
          value={stats.pendingOffers}
          icon={<FileText className="w-6 h-6 text-amber-600" />}
          color="bg-amber-100"
        />
      </div>

      {/* Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Key Metrics */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">System Overview</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-slate-600">Total Employees:</span>
              <span className="font-semibold text-slate-900">{stats.totalEmployees}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-slate-600">Active Employees:</span>
              <span className="font-semibold text-green-600">{stats.activeEmployees}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-slate-600">Interns:</span>
              <span className="font-semibold text-purple-600">{stats.totalInterns}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-slate-600">Pending Offers:</span>
              <span className="font-semibold text-amber-600">{stats.pendingOffers}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a
              href="/employees/new"
              className="block w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-center text-sm"
            >
              Add New Employee
            </a>
            <a
              href="/interns/new"
              className="block w-full px-4 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition text-center text-sm"
            >
              Add New Intern
            </a>
            <a
              href="/employees"
              className="block w-full px-4 py-3 bg-slate-600 text-white rounded-lg font-medium hover:bg-slate-700 transition text-center text-sm"
            >
              View All Employees
            </a>
          </div>
        </div>
      </div>

      {/* Recent Employees */}
      <div className="bg-white rounded-lg shadow border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Recently Added</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Role</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Added</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.length > 0 ? (
                recentEmployees.map((employee) => {
                  const fullName = `${employee.first_name} ${employee.last_name}`;
                  const addedDate = new Date(employee.created_at).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  );

                  return (
                    <tr key={employee.id} className="border-b">
                      <td className="p-3 font-medium text-slate-900">{fullName}</td>
                      <td className="p-3 text-slate-600">{employee.role}</td>
                      <td className="p-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            employee.status
                          )}`}
                        >
                          {employee.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600">{addedDate}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">
                    No recent employees. Add your first employee to get started!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">📋 Employee Management</h3>
          <p className="text-blue-800 text-sm">Manage all employees and track their employment status, roles, and performance metrics.</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <h3 className="text-lg font-semibold text-green-900 mb-2">🎓 Internship Program</h3>
          <p className="text-green-800 text-sm">Manage internship programs, track interns, and monitor their progress.</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">📄 Documentation</h3>
          <p className="text-purple-800 text-sm">Generate and manage employment agreements, certificates, and other documentation.</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-6 border border-amber-200">
          <h3 className="text-lg font-semibold text-amber-900 mb-2">💼 Offers & Recruitment</h3>
          <p className="text-amber-800 text-sm">Manage job offers, track recruitment status, and communicate with candidates.</p>
        </div>
      </div>
    </div>
  );
}

