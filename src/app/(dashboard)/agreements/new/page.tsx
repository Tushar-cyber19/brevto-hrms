'use client';

import { Suspense } from 'react';
import CreateAgreementContent from './create-agreement-content';

export default function CreateAgreementPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <CreateAgreementContent />
    </Suspense>
  );
}
