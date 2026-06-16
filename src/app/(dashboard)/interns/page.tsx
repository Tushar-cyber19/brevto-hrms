'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { Intern } from '@/types';
import { Search } from 'lucide-react';

export default function InternsPage() {
  const [interns, setInterns] = useState<Intern[]>([]);
  const [filteredInterns, setFilteredInterns] = useState<Intern[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInterns();
  }, []);

  async function loadInterns() {
    try {
      const supabase = createClient();

      const { data: interns } = await supabase
        .from('employees')
        .select('*')
        .not('intern_code', 'is', null)
        .order('created_at', { ascending: false });

      setInterns(interns || []);
      setFilteredInterns(interns || []);
    } catch (error) {
      console.error('Error loading interns:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let result = interns;

    if (searchTerm) {
      result = result.filter((intern) =>
        `${intern.first_name} ${intern.last_name}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        intern.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        intern.intern_code?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter) {
      result = result.filter((intern) => intern.status === statusFilter);
    }

    setFilteredInterns(result);
  }, [searchTerm, statusFilter, interns]);

  const statusColors: Record<string, string> = {
    SELECTED: 'bg-blue-100 text-blue-800',
    ACTIVE: 'bg-green-100 text-green-800',
    COMPLETED: 'bg-gray-100 text-gray-800',
    REJECTED: 'bg-red-100 text-red-800',
    ON_HOLD: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <PageContainer>
      <PageHeader title="Interns" />

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by name, email, intern code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border rounded-md px-3 py-2"
              >
                <option value="">All Statuses</option>
                <option value="SELECTED">Selected</option>
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
                <option value="REJECTED">Rejected</option>
                <option value="ON_HOLD">On Hold</option>
              </select>
            </div>
            <Link href="/interns/new">
              <Button>+ Create Intern</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="text-left p-4">Intern Code</th>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Department</th>
              <th className="text-left p-4">Role</th>
              <th className="text-left p-4">Start Date</th>
              <th className="text-left p-4">End Date</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInterns?.map((intern: Intern) => (
              <tr key={intern.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">{intern.intern_code}</td>
                <td className="p-4">
                  {intern.first_name} {intern.last_name}
                </td>
                <td className="p-4">{intern.email}</td>
                <td className="p-4">{intern.department_id}</td>
                <td className="p-4">{intern.role}</td>
                <td className="p-4 text-sm">
                  {new Date(intern.start_date).toLocaleDateString()}
                </td>
                <td className="p-4 text-sm">
                  {new Date(intern.end_date).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <Badge className={statusColors[intern.status]}>
                    {intern.status}
                  </Badge>
                </td>
                <td className="p-4 flex gap-2">
                  <Link href={`/interns/${intern.id}`}>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </Link>
                  <Link href={`/interns/${intern.id}/edit`}>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredInterns?.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            No interns found.
          </div>
        )}
      </div>
    </PageContainer>
  );
}

