import type { Metadata } from "next";
import { getTreatment } from "@/lib/treatments";
import { resultImages } from "@/lib/results";
import { TreatmentPage, buildTreatmentMetadata } from "@/components/treatment/treatment-page";

const treatment = getTreatment("info-filler")!;
export const metadata: Metadata = buildTreatmentMetadata(treatment);

export default function Page() {
  return (
    <TreatmentPage
      treatment={treatment}
      gallery={resultImages.filter(
        (image) => image.category === "Lips" || image.category === "Facial balance",
      )}
    />
  );
}
