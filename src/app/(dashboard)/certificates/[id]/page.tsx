'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { Certificate, Intern } from '@/types';
import Link from 'next/link';

export default function CertificateDetailsPage() {
  const params = useParams();
  const certificateId = params.id as string;

  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [intern, setIntern] = useState<Intern | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCertificateDetails();
  }, [certificateId]);

  async function loadCertificateDetails() {
    try {
      const supabase = createClient();

      // Get certificate details
      const { data: certificateData } = await supabase
        .from('certificates')
        .select('*')
        .eq('id', certificateId)
        .single();

      setCertificate(certificateData);

      if (certificateData) {
        // Get intern details
        const { data: internData } = await supabase
          .from('employees')
          .select('*')
          .eq('id', certificateData.intern_id)
          .single();

        setIntern(internData);
      }
    } catch (error) {
      console.error('Error loading certificate details:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!certificate) return <div>Certificate not found</div>;

  return (
    <PageContainer>
      <PageHeader
        title={`Certificate ${certificate.certificate_number}`}
        backLink="/certificates"
      />

      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Certificate Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Certificate Number</span>
              <p className="font-semibold">{certificate.certificate_number}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Issue Date</span>
              <p>{new Date(certificate.issue_date).toLocaleDateString()}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Completion Date</span>
              <p>{new Date(certificate.completion_date).toLocaleDateString()}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Verification Status</span>
              <p>
                {certificate.is_verified ? (
                  <span className="text-green-600 font-semibold">Verified</span>
                ) : (
                  <span className="text-gray-600">Not Verified</span>
                )}
              </p>
            </div>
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

      {certificate.performance_remarks && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Performance Remarks</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{certificate.performance_remarks}</p>
          </CardContent>
        </Card>
      )}

      {/* Certificate Preview */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Certificate Preview</CardTitle>
        </CardHeader>
        <CardContent>
          {certificate.pdf_path ? (
            <iframe
              src={certificate.pdf_path}
              className="w-full h-96"
              title="Certificate PDF"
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
        <Link href={`/verify/${certificate.certificate_number}`} target="_blank">
          <Button variant="outline">Share Public Link</Button>
        </Link>
      </div>
    </PageContainer>
  );
}
