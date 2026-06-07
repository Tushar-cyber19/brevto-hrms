import { Suspense } from "react";
import UpdatePasswordInner from "./update-password-inner";

export default function UpdatePasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}> 
      <UpdatePasswordInner />
    </Suspense>
  );
}


