'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import Link from 'next/link';
import { Agreement, Intern } from '@/types';
import { Search } from 'lucide-react';

export default function AgreementsPage() {
  const [agreements, setAgreements] = useState<
    Array<Agreement & { intern?: Intern }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  useEffect(() => {
    loadAgreements();
  }, []);

  async function loadAgreements() {
    try {
      const supabase = createClient();

      let query = supabase.from('agreements').select('*');

      if (filterStatus) {
        query = query.eq('status', filterStatus);
      }

      const { data: agreementsData } = await query.order('generated_date', {
        ascending: false,
      });

      if (agreementsData) {
        // Load intern details for each agreement
        const agreementsWithInterns = await Promise.all(
          agreementsData.map(async (agreement) => {
            const { data: intern } = await supabase
              .from('employees')
              .select('*')
              .eq('id', agreement.intern_id)
              .single();
            return { ...agreement, intern };
          })
        );

        setAgreements(agreementsWithInterns);
      }
    } catch (error) {
      console.error('Error loading agreements:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredAgreements = agreements.filter((agreement) => {
    const matchesSearch =
      agreement.agreement_number
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      agreement.intern?.first_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      agreement.intern?.last_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-800',
    GENERATED: 'bg-blue-100 text-blue-800',
    SENT: 'bg-yellow-100 text-yellow-800',
    SIGNED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
  };

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Agreements" />

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by agreement number, intern name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  loadAgreements();
                }}
                className="border rounded-md px-3 py-2"
              >
                <option value="">All Statuses</option>
                <option value="DRAFT">Draft</option>
                <option value="GENERATED">Generated</option>
                <option value="SENT">Sent</option>
                <option value="SIGNED">Signed</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
            <Link href="/agreements/new">
              <Button>+ New Agreement</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="text-left p-4">Agreement Number</th>
              <th className="text-left p-4">Intern Name</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Signed</th>
              <th className="text-left p-4">Generated Date</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAgreements.map((agreement) => (
              <tr key={agreement.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  {agreement.agreement_number}
                </td>
                <td className="p-4">
                  {agreement.intern
                    ? `${agreement.intern.first_name} ${agreement.intern.last_name}`
                    : 'N/A'}
                </td>
                <td className="p-4">
                  <Badge className={statusColors[agreement.status]}>
                    {agreement.status}
                  </Badge>
                </td>
                <td className="p-4">
                  <Badge
                    variant="outline"
                    className={
                      agreement.signed_status
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }
                  >
                    {agreement.signed_status ? 'Signed' : 'Not Signed'}
                  </Badge>
                </td>
                <td className="p-4">
                  {new Date(agreement.generated_date).toLocaleDateString()}
                </td>
                <td className="p-4 flex gap-2">
                  <Link href={`/agreements/${agreement.id}`}>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </Link>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                  {agreement.status !== 'SENT' && (
                    <Button size="sm" variant="outline">
                      Send
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredAgreements.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No agreements found.
          </div>
        )}
      </div>
    </PageContainer>
  );
}