'use client';

import { Suspense } from 'react';
import CreateOfferContent from './create-offer-content';

export default function CreateOfferPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <CreateOfferContent />
    </Suspense>
  );
}
