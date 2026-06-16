'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { OfferLetter, Intern } from '@/types';
import Link from 'next/link';

export default function OfferDetailsPage() {
  const params = useParams();
  const offerId = params.id as string;

  const [offer, setOffer] = useState<OfferLetter | null>(null);
  const [intern, setIntern] = useState<Intern | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOfferDetails();
  }, [offerId]);

  async function loadOfferDetails() {
    try {
      const supabase = createClient();

      // Get offer details
      const { data: offerData } = await supabase
        .from('offer_letters')
        .select('*')
        .eq('id', offerId)
        .single();

      setOffer(offerData);

      if (offerData) {
        // Get intern details
        const { data: internData } = await supabase
          .from('employees')
          .select('*')
          .eq('id', offerData.intern_id)
          .single();

        setIntern(internData);
      }
    } catch (error) {
      console.error('Error loading offer details:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!offer) return <div>Offer not found</div>;

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-800',
    GENERATED: 'bg-blue-100 text-blue-800',
    SENT: 'bg-yellow-100 text-yellow-800',
    ACCEPTED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
  };

  return (
    <PageContainer>
      <PageHeader title={`Offer ${offer.offer_number}`} backLink="/offers" />

      <div className="grid grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Offer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Offer Number</span>
              <p className="font-semibold">{offer.offer_number}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Status</span>
              <Badge className={statusColors[offer.status]}>{offer.status}</Badge>
            </div>
            <div>
              <span className="text-sm text-gray-600">Generated Date</span>
              <p>{new Date(offer.generated_date).toLocaleDateString()}</p>
            </div>
            {offer.sent_date && (
              <div>
                <span className="text-sm text-gray-600">Sent Date</span>
                <p>{new Date(offer.sent_date).toLocaleDateString()}</p>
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

      {/* PDF Preview / Placeholder */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Document Preview</CardTitle>
        </CardHeader>
        <CardContent>
          {offer.pdf_path ? (
            <iframe
              src={offer.pdf_path}
              className="w-full h-96"
              title="Offer PDF"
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
        {offer.status !== 'SENT' && <Button variant="outline">Send</Button>}
      </div>
    </PageContainer>
  );
}
