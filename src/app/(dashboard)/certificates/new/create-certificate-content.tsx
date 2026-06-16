'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { Intern } from '@/types';
import { toast } from 'sonner';

export default function CreateCertificateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const internParam = searchParams?.get('intern');

  const [interns, setInterns] = useState<Intern[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    intern_id: internParam || '',
    completion_date: '',
    performance_remarks: '',
  });

  useEffect(() => {
    loadInterns();
  }, []);

  async function loadInterns() {
    try {
      const supabase = createClient();

      const { data: internsData } = await supabase
        .from('employees')
        .select('*')
        .not('intern_code', 'is', null)
        .eq('status', 'COMPLETED');

      setInterns(internsData || []);
    } catch (error) {
      console.error('Error loading interns:', error);
      toast.error('Failed to load interns');
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateCertificate(e: React.FormEvent) {
    e.preventDefault();

    if (!formData.intern_id || !formData.completion_date) {
      toast.error('Please fill in all required fields');
      return;
    }

    setGenerating(true);

    try {
      const supabase = createClient();

      // Generate certificate number
      const { data: existingCerts } = await supabase
        .from('certificates')
        .select('certificate_number')
        .order('created_at', { ascending: false })
        .limit(1);

      const lastNumber = existingCerts?.[0]?.certificate_number
        ? parseInt(existingCerts[0].certificate_number.split('-')[1] || '0')
        : 0;
      const certificateNumber = `CERT-${String(lastNumber + 1).padStart(6, '0')}`;

      // Create certificate
      const { data: newCert, error } = await supabase
        .from('certificates')
        .insert({
          certificate_number: certificateNumber,
          intern_id: formData.intern_id,
          issue_date: new Date().toISOString(),
          completion_date: formData.completion_date,
          performance_remarks: formData.performance_remarks || null,
          is_verified: false,
        })
        .select()
        .single();

      if (error) throw error;

      toast.success('Certificate generated successfully');
      router.push(`/certificates/${newCert.id}`);
    } catch (error) {
      console.error('Error generating certificate:', error);
      toast.error('Failed to generate certificate');
    } finally {
      setGenerating(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Generate Certificate" backLink="/certificates" />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Certificate Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerateCertificate} className="space-y-6">
            <div>
              <label className="text-sm font-medium block mb-2">
                Select Intern
              </label>
              <select
                value={formData.intern_id}
                onChange={(e) =>
                  setFormData({ ...formData, intern_id: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-md"
                required
              >
                <option value="">-- Choose an intern --</option>
                {interns.map((intern) => (
                  <option key={intern.id} value={intern.id}>
                    {intern.first_name} {intern.last_name} ({intern.role})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">
                Completion Date
              </label>
              <input
                type="date"
                value={formData.completion_date}
                onChange={(e) =>
                  setFormData({ ...formData, completion_date: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">
                Performance Remarks (Optional)
              </label>
              <textarea
                value={formData.performance_remarks}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    performance_remarks: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border rounded-md"
                rows={4}
                placeholder="Enter performance remarks for the intern..."
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                This will generate a new certificate for the selected intern.
                The certificate will be marked as not verified until you
                approve it.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={generating}>
                {generating ? 'Generating...' : 'Generate Certificate'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
