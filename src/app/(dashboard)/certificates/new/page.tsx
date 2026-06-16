'use client';

import { Suspense } from 'react';
import CreateCertificateContent from './create-certificate-content';

export default function CreateCertificatePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <CreateCertificateContent />
    </Suspense>
  );
}
