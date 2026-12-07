import type { Metadata } from "next";
import { getTreatment } from "@/lib/treatments";
import { TreatmentPage, buildTreatmentMetadata } from "@/components/treatment/treatment-page";

const treatment = getTreatment("pdo-threads")!;
export const metadata: Metadata = buildTreatmentMetadata(treatment);

export default function Page() {
  return <TreatmentPage treatment={treatment} />;
}
