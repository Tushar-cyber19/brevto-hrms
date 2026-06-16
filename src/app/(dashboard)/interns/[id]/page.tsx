'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import Link from 'next/link';
import { Intern, OfferLetter, Agreement, Certificate } from '@/types';

export default function InternDetailsPage() {
  const params = useParams();
  const internId = params.id as string;

  const [intern, setIntern] = useState<Intern | null>(null);
  const [offers, setOffers] = useState<OfferLetter[]>([]);
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInternDetails();
  }, [internId]);

  async function loadInternDetails() {
    try {
      const supabase = createClient();

      // Get intern details
      const { data: internData } = await supabase
        .from('employees')
        .select('*')
        .eq('id', internId)
        .single();

      setIntern(internData);

      if (internData) {
        // Get related documents
        const { data: offersData } = await supabase
          .from('offer_letters')
          .select('*')
          .eq('intern_id', internId);

        const { data: agreementsData } = await supabase
          .from('agreements')
          .select('*')
          .eq('intern_id', internId);

        const { data: certificatesData } = await supabase
          .from('certificates')
          .select('*')
          .eq('intern_id', internId);

        setOffers(offersData || []);
        setAgreements(agreementsData || []);
        setCertificates(certificatesData || []);
      }
    } catch (error) {
      console.error('Error loading intern details:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!intern) return <div>Intern not found</div>;

  const statusColors: Record<string, string> = {
    SELECTED: 'bg-blue-100 text-blue-800',
    ACTIVE: 'bg-green-100 text-green-800',
    COMPLETED: 'bg-gray-100 text-gray-800',
    REJECTED: 'bg-red-100 text-red-800',
    ON_HOLD: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <PageContainer>
      <PageHeader title={`${intern.first_name} ${intern.last_name}`} backLink="/interns" />

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <span className="text-sm text-gray-600">Intern Code</span>
              <p className="font-semibold">{intern.intern_code}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Status</span>
              <Badge className={statusColors[intern.status]}>{intern.status}</Badge>
            </div>
            <div>
              <span className="text-sm text-gray-600">Department</span>
              <p>{intern.department_id}</p>
            </div>
          </CardContent>
        </Card>

        {/* Personal Details */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <span className="text-sm text-gray-600">Email</span>
              <p className="font-semibold">{intern.email}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Phone</span>
              <p>{intern.phone}</p>
            </div>
          </CardContent>
        </Card>

        {/* Academic Details */}
        <Card>
          <CardHeader>
            <CardTitle>Academic Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <span className="text-sm text-gray-600">College</span>
              <p>{intern.college}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">University</span>
              <p>{intern.university}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Internship Details */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Internship Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <span className="text-sm text-gray-600">Role</span>
              <p className="font-semibold">{intern.role}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Stipend</span>
              <p className="font-semibold">₹{intern.stipend}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Start Date</span>
              <p>{intern.start_date}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">End Date</span>
              <p>{intern.end_date}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Offer Letters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {offers.length > 0 ? (
              offers.map((offer) => (
                <div key={offer.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-semibold text-sm">{offer.offer_number}</p>
                    <Badge variant="outline">{offer.status}</Badge>
                  </div>
                  <Link href={`/offers/${offer.id}`} className="text-blue-600 text-sm">
                    View
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No offer letters</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Agreements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {agreements.length > 0 ? (
              agreements.map((agreement) => (
                <div key={agreement.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-semibold text-sm">{agreement.agreement_number}</p>
                    <Badge variant="outline">{agreement.status}</Badge>
                  </div>
                  <Link href={`/agreements/${agreement.id}`} className="text-blue-600 text-sm">
                    View
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No agreements</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Certificates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {certificates.length > 0 ? (
              certificates.map((cert) => (
                <div key={cert.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-semibold text-sm">{cert.certificate_number}</p>
                    <p className="text-xs text-gray-600">{cert.issue_date}</p>
                  </div>
                  <Link href={`/certificates/${cert.id}`} className="text-blue-600 text-sm">
                    View
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No certificates</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Link href={`/interns/${internId}/edit`}>
          <Button>Edit Intern</Button>
        </Link>
        <Link href={`/offers/new?intern=${internId}`}>
          <Button variant="outline">Generate Offer</Button>
        </Link>
        <Link href={`/agreements/new?intern=${internId}`}>
          <Button variant="outline">Generate Agreement</Button>
        </Link>
        <Link href={`/certificates/new?intern=${internId}`}>
          <Button variant="outline">Generate Certificate</Button>
        </Link>
      </div>
    </PageContainer>
  );
}
