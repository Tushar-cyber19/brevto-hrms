'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import {
  Users,
  CheckCircle,
  Clock,
  FileText,
  Award,
  TrendingUp,
} from 'lucide-react';

interface DashboardStats {
  total_interns: number;
  active_interns: number;
  completed_interns: number;
  pending_offers: number;
  pending_agreements: number;
  certificates_issued: number;
  recent_activities: any[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    total_interns: 0,
    active_interns: 0,
    completed_interns: 0,
    pending_offers: 0,
    pending_agreements: 0,
    certificates_issued: 0,
    recent_activities: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  async function loadDashboardStats() {
    try {
      const supabase = createClient();

      // Get intern counts
      const { count: totalCount } = await supabase
        .from('employees')
        .select('*', { count: 'exact', head: true })
        .not('intern_code', 'is', null);

      const { count: activeCount } = await supabase
        .from('employees')
        .select('*', { count: 'exact', head: true })
        .not('intern_code', 'is', null)
        .eq('status', 'ACTIVE');

      const { count: completedCount } = await supabase
        .from('employees')
        .select('*', { count: 'exact', head: true })
        .not('intern_code', 'is', null)
        .eq('status', 'COMPLETED');

      // Get document counts
      const { count: pendingOffers } = await supabase
        .from('offer_letters')
        .select('*', { count: 'exact', head: true })
        .in('status', ['DRAFT', 'GENERATED']);

      const { count: pendingAgreements } = await supabase
        .from('agreements')
        .select('*', { count: 'exact', head: true })
        .in('status', ['DRAFT', 'GENERATED', 'SENT']);

      const { count: certificatesCount } = await supabase
        .from('certificates')
        .select('*', { count: 'exact', head: true });

      // Get recent activities
      const { data: recentInterns } = await supabase
        .from('employees')
        .select('id, first_name, last_name, created_at, status')
        .not('intern_code', 'is', null)
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        total_interns: totalCount || 0,
        active_interns: activeCount || 0,
        completed_interns: completedCount || 0,
        pending_offers: pendingOffers || 0,
        pending_agreements: pendingAgreements || 0,
        certificates_issued: certificatesCount || 0,
        recent_activities: recentInterns || [],
      });
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  }

  const KPICards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Total Interns */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Interns</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.total_interns}</div>
          <p className="text-xs text-muted-foreground mt-1">
            +{stats.active_interns} active this period
          </p>
        </CardContent>
      </Card>

      {/* Active Interns */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Interns</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.active_interns}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {stats.total_interns > 0
              ? Math.round((stats.active_interns / stats.total_interns) * 100)
              : 0}% of total
          </p>
        </CardContent>
      </Card>

      {/* Completed Interns */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed</CardTitle>
          <Award className="h-4 w-4 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.completed_interns}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {stats.total_interns > 0
              ? Math.round((stats.completed_interns / stats.total_interns) * 100)
              : 0}% completion rate
          </p>
        </CardContent>
      </Card>

      {/* Pending Offers */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Offers</CardTitle>
          <FileText className="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.pending_offers}</div>
          <p className="text-xs text-muted-foreground mt-1">Awaiting action</p>
        </CardContent>
      </Card>

      {/* Pending Agreements */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Agreements</CardTitle>
          <Clock className="h-4 w-4 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.pending_agreements}</div>
          <p className="text-xs text-muted-foreground mt-1">Awaiting signature</p>
        </CardContent>
      </Card>

      {/* Certificates Issued */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Certificates</CardTitle>
          <TrendingUp className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.certificates_issued}</div>
          <p className="text-xs text-muted-foreground mt-1">Issued to date</p>
        </CardContent>
      </Card>
    </div>
  );

  const QuickActions = () => (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Link href="/interns/new">
          <Button variant="outline" className="w-full">
            Create Intern
          </Button>
        </Link>
        <Link href="/offers">
          <Button variant="outline" className="w-full">
            Generate Offer
          </Button>
        </Link>
        <Link href="/agreements">
          <Button variant="outline" className="w-full">
            Generate Agreement
          </Button>
        </Link>
        <Link href="/certificates">
          <Button variant="outline" className="w-full">
            Generate Certificate
          </Button>
        </Link>
      </CardContent>
    </Card>
  );

  const RecentActivity = () => (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {stats.recent_activities.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recent activity</p>
        ) : (
          stats.recent_activities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium">
                  {activity.first_name} {activity.last_name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(activity.created_at), 'MMM dd, HH:mm')}
                </p>
              </div>
              <Badge variant="secondary" className="ml-2">
                {activity.status}
              </Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your internship program.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI Cards Grid */}
          <KPICards />

          {/* Quick Actions & Recent Activity */}
          <div className="grid grid-cols-full lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <QuickActions />
            </div>
            <div>
              <RecentActivity />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

