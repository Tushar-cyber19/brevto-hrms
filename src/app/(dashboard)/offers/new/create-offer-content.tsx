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

export default function CreateOfferContent() {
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
        .eq('status', 'SELECTED');

      setInterns(internsData || []);
    } catch (error) {
      console.error('Error loading interns:', error);
      toast.error('Failed to load interns');
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateOffer(e: React.FormEvent) {
    e.preventDefault();

    if (!formData.intern_id) {
      toast.error('Please select an intern');
      return;
    }

    setGenerating(true);

    try {
      const supabase = createClient();

      // Generate offer number
      const { data: existingOffers } = await supabase
        .from('offer_letters')
        .select('offer_number')
        .order('created_at', { ascending: false })
        .limit(1);

      const lastNumber = existingOffers?.[0]?.offer_number
        ? parseInt(existingOffers[0].offer_number.split('-')[1] || '0')
        : 0;
      const offerNumber = `OF-${String(lastNumber + 1).padStart(5, '0')}`;

      // Create offer
      const { data: newOffer, error } = await supabase
        .from('offer_letters')
        .insert({
          offer_number: offerNumber,
          intern_id: formData.intern_id,
          status: 'GENERATED',
          generated_date: new Date().toISOString(),
          template_id: formData.template_id || null,
        })
        .select()
        .single();

      if (error) throw error;

      toast.success('Offer generated successfully');
      router.push(`/offers/${newOffer.id}`);
    } catch (error) {
      console.error('Error generating offer:', error);
      toast.error('Failed to generate offer');
    } finally {
      setGenerating(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Generate Offer Letter" backLink="/offers" />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Offer Letter Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerateOffer} className="space-y-6">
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
                This will generate a new offer letter for the selected intern.
                You can customize and send it from the offer details page.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={generating}>
                {generating ? 'Generating...' : 'Generate Offer'}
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
