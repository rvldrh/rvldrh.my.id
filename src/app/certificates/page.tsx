import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CertificatesBoard from "@/features/certificates/CertificatesBoard";
import { getCertificates, getStats } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Certificates earned by Rivaldo Rizky Habibie: BNSP and Telkom web programmer, UKK, Certiport JavaScript, Google, tech classes and events.",
  alternates: { canonical: "/certificates" },
};

export default function CertificatesPage() {
  const certificates = getCertificates();
  const stats = getStats();
  return (
    <div className="mx-auto max-w-site px-4 pb-24 sm:px-6">
      <PageHeader eyebrow={`Certificates · ${stats.certificates}`} title="Proof of the hours behind the work.">
        Competency tests, tech classes, courses and events from {stats.certificates} certificates. Open any one to view
        it full size; the BNSP and Telkom certificates also show their back pages.
      </PageHeader>
      <CertificatesBoard certificates={certificates} />
    </div>
  );
}
