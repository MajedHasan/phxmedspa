export type ResultCategory = "Lips" | "Facial balance" | "PRF & PRP" | "Neuromodulators";

export type ResultImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: ResultCategory;
  note?: string;
};

/**
 * A curated subset of result images published by Phoenix Medspa. Images are
 * shown as supplied, with a category and a result-variance disclaimer. Some are
 * multi-panel before/after composites; the panel order is not re-labelled by us.
 */
export const resultImages: ResultImage[] = [
  {
    src: "/images/results-lips-01.jpg",
    width: 1392,
    height: 1856,
    alt: "Four-panel lip filler before and after result from Phoenix Medspa",
    category: "Lips",
  },
  {
    src: "/images/results-lips-02.jpg",
    width: 1097,
    height: 1030,
    alt: "Lip filler before and after result from Phoenix Medspa",
    category: "Lips",
  },
  {
    src: "/images/results-lips-03.jpg",
    width: 1440,
    height: 1351,
    alt: "Lip filler side-profile before and after result from Phoenix Medspa",
    category: "Lips",
  },
  {
    src: "/images/results-lips-04.jpg",
    width: 1125,
    height: 1122,
    alt: "Four-panel lip filler result from Phoenix Medspa",
    category: "Lips",
  },
  {
    src: "/images/results-jawline-01.jpg",
    width: 1125,
    height: 1120,
    alt: "Jawline and lower-face profile before and after result from Phoenix Medspa",
    category: "Facial balance",
  },
  {
    src: "/images/results-lower-face-01.jpg",
    width: 1124,
    height: 1124,
    alt: "Lower-face before and after result from Phoenix Medspa",
    category: "Facial balance",
  },
  {
    src: "/images/results-face-01.jpg",
    width: 1792,
    height: 1673,
    alt: "Full-face before and after result from Phoenix Medspa",
    category: "Facial balance",
  },
  {
    src: "/images/results-prf-ez-gel-01.jpg",
    width: 1440,
    height: 1914,
    alt: "PRF EZ Gel treated and untreated cheek comparison from Phoenix Medspa",
    category: "PRF & PRP",
  },
  {
    src: "/images/results-prf-ez-gel-02.jpg",
    width: 1412,
    height: 1773,
    alt: "PRF EZ Gel under-eye before and after result from Phoenix Medspa",
    category: "PRF & PRP",
  },
  {
    src: "/images/results-prf-ez-gel-03.jpg",
    width: 1440,
    height: 1920,
    alt: "PRF EZ Gel minor correction comparison from Phoenix Medspa",
    category: "PRF & PRP",
  },
  {
    src: "/images/results-tox-01.jpg",
    width: 1125,
    height: 1403,
    alt: "Forehead lines before and after neuromodulator treatment at Phoenix Medspa",
    category: "Neuromodulators",
  },
  {
    src: "/images/results-tox-02.jpg",
    width: 1125,
    height: 1396,
    alt: "Frown lines before and after neuromodulator treatment at Phoenix Medspa",
    category: "Neuromodulators",
  },
  {
    src: "/images/results-tox-03.jpg",
    width: 1277,
    height: 1270,
    alt: "Forehead lines before and four days after Dysport at Phoenix Medspa",
    category: "Neuromodulators",
  },
  {
    src: "/images/results-tox-04.jpg",
    width: 1285,
    height: 1285,
    alt: "Expression lines before and after neuromodulator treatment at Phoenix Medspa",
    category: "Neuromodulators",
  },
];

export const resultDisclaimer =
  "Results are individual and not guaranteed. Images are reproduced from Phoenix Medspa's own published galleries; treatment details, timing and consent are held by the clinic. Consider scheduling a consultation to discuss whether a treatment is appropriate for you.";
