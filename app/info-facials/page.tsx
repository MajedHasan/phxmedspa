import type { Metadata } from "next";
import { getTreatment } from "@/lib/treatments";
import { TreatmentPage, buildTreatmentMetadata } from "@/components/treatment/treatment-page";

const treatment = getTreatment("info-facials")!;
export const metadata: Metadata = buildTreatmentMetadata(treatment);

export default function Page() {
  return <TreatmentPage treatment={treatment} />;
}
