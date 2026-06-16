'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { Agreement, Intern } from '@/types';
import Link from 'next/link';

export default function AgreementDetailsPage() {
  const params = useParams();
  const agreementId = params.id as string;

  const [agreement, setAgreement] = useState<Agreement | null>(null);
  const [intern, setIntern] = useState<Intern | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAgreementDetails();
  }, [agreementId]);

  async function loadAgreementDetails() {
    try {
      const supabase = createClient();

      // Get agreement details
      const { data: agreementData } = await supabase
        .from('agreements')
        .select('*')
        .eq('id', agreementId)
        .single();

      setAgreement(agreementData);

      if (agreementData) {
        // Get intern details
        const { data: internData } = await supabase
          .from('employees')
          .select('*')
          .eq('id', agreementData.intern_id)
          .single();

        setIntern(internData);
      }
    } catch (error) {
      console.error('Error loading agreement details:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!agreement) return <div>Agreement not found</div>;

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-800',
    GENERATED: 'bg-blue-100 text-blue-800',
    SENT: 'bg-yellow-100 text-yellow-800',
    SIGNED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
  };

  return (
    <PageContainer>
      <PageHeader title={`Agreement ${agreement.agreement_number}`} backLink="/agreements" />

      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Agreement Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Agreement Number</span>
              <p className="font-semibold">{agreement.agreement_number}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Status</span>
              <Badge className={statusColors[agreement.status]}>
                {agreement.status}
              </Badge>
            </div>
            <div>
              <span className="text-sm text-gray-600">Signed Status</span>
              <Badge variant="outline">
                {agreement.signed_status ? 'Signed' : 'Not Signed'}
              </Badge>
            </div>
            <div>
              <span className="text-sm text-gray-600">Generated Date</span>
              <p>{new Date(agreement.generated_date).toLocaleDateString()}</p>
            </div>
            {agreement.signed_date && (
              <div>
                <span className="text-sm text-gray-600">Signed Date</span>
                <p>{new Date(agreement.signed_date).toLocaleDateString()}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {intern && (
          <Card>
            <CardHeader>
              <CardTitle>Intern Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <span className="text-sm text-gray-600">Name</span>
                <p className="font-semibold">
                  {intern.first_name} {intern.last_name}
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Email</span>
                <p>{intern.email}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Role</span>
                <p>{intern.role}</p>
              </div>
              <Link href={`/interns/${intern.id}`} className="text-blue-600">
                View Intern Details →
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Agreement Sections */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
          { title: 'NDA', description: 'Non-Disclosure Agreement' },
          { title: 'Confidentiality', description: 'Confidentiality Clause' },
          { title: 'IP Ownership', description: 'Intellectual Property Clause' },
          { title: 'Certificate Clause', description: 'Certificate Terms' },
          { title: 'BYOD Clause', description: 'Bring Your Own Device Policy' },
          { title: 'Termination Clause', description: 'Termination Terms' },
        ].map((section) => (
          <Card key={section.title}>
            <CardContent className="pt-6">
              <div>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="text-sm text-gray-600">{section.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* PDF Preview */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Document Preview</CardTitle>
        </CardHeader>
        <CardContent>
          {agreement.pdf_path ? (
            <iframe
              src={agreement.pdf_path}
              className="w-full h-96"
              title="Agreement PDF"
            />
          ) : (
            <div className="p-8 text-center text-gray-500">
              PDF Preview not available yet
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button>Download PDF</Button>
        <Button variant="outline">Email</Button>
        {agreement.status !== 'SENT' && (
          <Button variant="outline">Send</Button>
        )}
        {!agreement.signed_status && agreement.status === 'SENT' && (
          <Button variant="outline">Mark as Signed</Button>
        )}
      </div>
    </PageContainer>
  );
}
