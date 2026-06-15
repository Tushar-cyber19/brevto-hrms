import PageContainer from "@/components/layout/page-container";
import OfferLetterGenerator from "./OfferLetterGenerator";

export default function OffersPage() {
  return (
    <PageContainer>
      <h1 className="text-2xl font-bold mb-6">Offer Letters</h1>

      <OfferLetterGenerator />
    </PageContainer>
  );
}



