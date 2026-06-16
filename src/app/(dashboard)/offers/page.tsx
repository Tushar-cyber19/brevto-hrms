'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import Link from 'next/link';
import { OfferLetter, Intern } from '@/types';
import { Search } from 'lucide-react';

export default function OffersPage() {
  const [offers, setOffers] = useState<
    Array<OfferLetter & { intern?: Intern }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  useEffect(() => {
    loadOffers();
  }, []);

  async function loadOffers() {
    try {
      const supabase = createClient();

      let query = supabase.from('offer_letters').select('*');

      if (filterStatus) {
        query = query.eq('status', filterStatus);
      }

      const { data: offersData } = await query.order('generated_date', {
        ascending: false,
      });

      if (offersData) {
        // Load intern details for each offer
        const offersWithInterns = await Promise.all(
          offersData.map(async (offer) => {
            const { data: intern } = await supabase
              .from('employees')
              .select('*')
              .eq('id', offer.intern_id)
              .single();
            return { ...offer, intern };
          })
        );

        setOffers(offersWithInterns);
      }
    } catch (error) {
      console.error('Error loading offers:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      offer.offer_number
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      offer.intern?.first_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      offer.intern?.last_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-800',
    GENERATED: 'bg-blue-100 text-blue-800',
    SENT: 'bg-yellow-100 text-yellow-800',
    ACCEPTED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
  };

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Offer Letters" />

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by offer number, intern name..."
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
                  loadOffers();
                }}
                className="border rounded-md px-3 py-2"
              >
                <option value="">All Statuses</option>
                <option value="DRAFT">Draft</option>
                <option value="GENERATED">Generated</option>
                <option value="SENT">Sent</option>
                <option value="ACCEPTED">Accepted</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
            <Link href="/offers/new">
              <Button>+ New Offer</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="text-left p-4">Offer Number</th>
              <th className="text-left p-4">Intern Name</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Generated Date</th>
              <th className="text-left p-4">Sent Date</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOffers.map((offer) => (
              <tr key={offer.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">{offer.offer_number}</td>
                <td className="p-4">
                  {offer.intern
                    ? `${offer.intern.first_name} ${offer.intern.last_name}`
                    : 'N/A'}
                </td>
                <td className="p-4">
                  <Badge className={statusColors[offer.status]}>
                    {offer.status}
                  </Badge>
                </td>
                <td className="p-4">
                  {new Date(offer.generated_date).toLocaleDateString()}
                </td>
                <td className="p-4">
                  {offer.sent_date
                    ? new Date(offer.sent_date).toLocaleDateString()
                    : '-'}
                </td>
                <td className="p-4 flex gap-2">
                  <Link href={`/offers/${offer.id}`}>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </Link>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                  {offer.status !== 'SENT' && (
                    <Button size="sm" variant="outline">
                      Send
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredOffers.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No offer letters found.
          </div>
        )}
      </div>
    </PageContainer>
  );
}



