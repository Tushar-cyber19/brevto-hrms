'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import Link from 'next/link';
import { Certificate, Intern } from '@/types';
import { Search } from 'lucide-react';

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<
    Array<Certificate & { intern?: Intern }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCertificates();
  }, []);

  async function loadCertificates() {
    try {
      const supabase = createClient();

      const { data: certificatesData } = await supabase
        .from('certificates')
        .select('*')
        .order('issue_date', { ascending: false });

      if (certificatesData) {
        // Load intern details for each certificate
        const certificatesWithInterns = await Promise.all(
          certificatesData.map(async (certificate) => {
            const { data: intern } = await supabase
              .from('employees')
              .select('*')
              .eq('id', certificate.intern_id)
              .single();
            return { ...certificate, intern };
          })
        );

        setCertificates(certificatesWithInterns);
      }
    } catch (error) {
      console.error('Error loading certificates:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredCertificates = certificates.filter((certificate) => {
    const matchesSearch =
      certificate.certificate_number
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      certificate.intern?.first_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      certificate.intern?.last_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Certificates" />

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by certificate number, intern name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md"
                />
              </div>
            </div>
            <Link href="/certificates/new">
              <Button>+ New Certificate</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="text-left p-4">Certificate Number</th>
              <th className="text-left p-4">Intern Name</th>
              <th className="text-left p-4">Issue Date</th>
              <th className="text-left p-4">Completion Date</th>
              <th className="text-left p-4">Verification</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCertificates.map((certificate) => (
              <tr key={certificate.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  {certificate.certificate_number}
                </td>
                <td className="p-4">
                  {certificate.intern
                    ? `${certificate.intern.first_name} ${certificate.intern.last_name}`
                    : 'N/A'}
                </td>
                <td className="p-4">
                  {new Date(certificate.issue_date).toLocaleDateString()}
                </td>
                <td className="p-4">
                  {new Date(
                    certificate.completion_date
                  ).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <span
                    className={
                      certificate.is_verified
                        ? 'text-green-600 font-semibold'
                        : 'text-gray-600'
                    }
                  >
                    {certificate.is_verified ? 'Verified' : 'Not Verified'}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <Link href={`/certificates/${certificate.id}`}>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </Link>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                  <Button size="sm" variant="outline">
                    Email
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCertificates.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No certificates found.
          </div>
        )}
      </div>
    </PageContainer>
  );
}