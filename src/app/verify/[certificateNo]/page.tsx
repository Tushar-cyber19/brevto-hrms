'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Certificate, Intern } from '@/types';

export default function CertificateVerificationPage() {
  const params = useParams();
  const certificateNo = params.certificateNo as string;

  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [intern, setIntern] = useState<Intern | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    loadCertificate();
  }, [certificateNo]);

  async function loadCertificate() {
    try {
      const supabase = createClient();

      // Get certificate by certificate number
      const { data: certificateData } = await supabase
        .from('certificates')
        .select('*')
        .eq('certificate_number', certificateNo)
        .single();

      if (!certificateData) {
        setNotFound(true);
        return;
      }

      setCertificate(certificateData);

      // Get intern details
      const { data: internData } = await supabase
        .from('employees')
        .select('*')
        .eq('id', certificateData.intern_id)
        .single();

      setIntern(internData);
    } catch (error) {
      console.error('Error loading certificate:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>Loading certificate...</div>
      </div>
    );
  }

  if (notFound || !certificate) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-2">Certificate Not Found</h1>
              <p className="text-gray-600">
                The certificate number you are looking for does not exist or
                may have been removed.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Certificate Verification</h1>
              <p className="text-gray-600">
                This is to verify the authenticity of the certificate
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Certificate Details */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Certificate Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="text-sm text-gray-600 block mb-1">
                    Certificate Number
                  </span>
                  <p className="font-semibold">{certificate.certificate_number}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="text-sm text-gray-600 block mb-1">
                    Issue Date
                  </span>
                  <p className="font-semibold">
                    {new Date(certificate.issue_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="text-sm text-gray-600 block mb-1">
                    Completion Date
                  </span>
                  <p className="font-semibold">
                    {new Date(
                      certificate.completion_date
                    ).toLocaleDateString()}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="text-sm text-gray-600 block mb-1">
                    Status
                  </span>
                  <Badge
                    className={
                      certificate.is_verified
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }
                  >
                    {certificate.is_verified ? 'VERIFIED' : 'PENDING'}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Intern Information */}
            {intern && (
              <div>
                <h2 className="text-xl font-semibold mb-4">
                  Intern Information
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-sm text-gray-600 block mb-1">
                      Full Name
                    </span>
                    <p className="font-semibold">
                      {intern.first_name} {intern.last_name}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-sm text-gray-600 block mb-1">
                      Email
                    </span>
                    <p className="font-semibold">{intern.email}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-sm text-gray-600 block mb-1">
                      Role
                    </span>
                    <p className="font-semibold">{intern.role}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-sm text-gray-600 block mb-1">
                      Department
                    </span>
                    <p className="font-semibold">{intern.department_id}</p>
                  </div>
                </div>
              </div>
            )}

            {certificate.performance_remarks && (
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  Performance Remarks
                </h2>
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-gray-700">{certificate.performance_remarks}</p>
                </div>
              </div>
            )}

            {/* Verification Status */}
            {certificate.is_verified && (
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-center text-green-800 font-semibold">
                  ✓ This certificate has been verified and is authentic
                </p>
              </div>
            )}

            {!certificate.is_verified && (
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <p className="text-center text-yellow-800 font-semibold">
                  ⚠ This certificate is pending verification
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>
            This certificate verification page is maintained by the HRMS system
          </p>
        </div>
      </div>
    </div>
  );
}
