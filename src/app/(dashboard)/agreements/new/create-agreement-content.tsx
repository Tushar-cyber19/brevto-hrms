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

export default function CreateAgreementContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const internParam = searchParams?.get('intern');

  const [interns, setInterns] = useState<Intern[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    intern_id: internParam || '',
    template_id: '',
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
        .in('status', ['SELECTED', 'ACTIVE']);

      setInterns(internsData || []);
    } catch (error) {
      console.error('Error loading interns:', error);
      toast.error('Failed to load interns');
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateAgreement(e: React.FormEvent) {
    e.preventDefault();

    if (!formData.intern_id) {
      toast.error('Please select an intern');
      return;
    }

    setGenerating(true);

    try {
      const supabase = createClient();

      // Generate agreement number
      const { data: existingAgreements } = await supabase
        .from('agreements')
        .select('agreement_number')
        .order('created_at', { ascending: false })
        .limit(1);

      const lastNumber = existingAgreements?.[0]?.agreement_number
        ? parseInt(existingAgreements[0].agreement_number.split('-')[1] || '0')
        : 0;
      const agreementNumber = `AG-${String(lastNumber + 1).padStart(5, '0')}`;

      // Create agreement
      const { data: newAgreement, error } = await supabase
        .from('agreements')
        .insert({
          agreement_number: agreementNumber,
          intern_id: formData.intern_id,
          status: 'GENERATED',
          signed_status: false,
          generated_date: new Date().toISOString(),
          template_id: formData.template_id || null,
        })
        .select()
        .single();

      if (error) throw error;

      toast.success('Agreement generated successfully');
      router.push(`/agreements/${newAgreement.id}`);
    } catch (error) {
      console.error('Error generating agreement:', error);
      toast.error('Failed to generate agreement');
    } finally {
      setGenerating(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Generate Agreement" backLink="/agreements" />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Agreement Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerateAgreement} className="space-y-6">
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
                Template (Optional)
              </label>
              <select
                value={formData.template_id}
                onChange={(e) =>
                  setFormData({ ...formData, template_id: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">-- Default Template --</option>
                {/* Templates would be loaded here */}
              </select>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                This will generate a new agreement for the selected intern. The
                agreement will include standard sections like NDA,
                Confidentiality, IP Ownership, and more.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={generating}>
                {generating ? 'Generating...' : 'Generate Agreement'}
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
