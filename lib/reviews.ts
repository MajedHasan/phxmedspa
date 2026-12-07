export type Review = {
  quote: string;
  name: string;
  source: string;
};

/**
 * Verbatim public reviews. Names and wording are preserved; no review copy is
 * invented. Displayed with source attribution and a date caveat.
 */
export const reviews: Review[] = [
  {
    quote:
      "Refel is an amazing injector, very knowledgeable and informative throughout my whole ez gel process. I have def found my away from home injector.. I will be back. Keep being amazing!",
    name: "Tammy Lucio",
    source: "Google review",
  },
  {
    quote:
      "First time going to Phoenix Medspa and they did not disappoint! I saw Miss Nurse Refel and Sean. They were absolutely amazing. Made me feel comfortable and made my appointment really enjoyable. I had my lips filled and had my forehead and jawline treated. I love and appreciated how knowledgeable she was and explained everything to me and what she recommended for the look I was going for.",
    name: "Samantha Florek",
    source: "Google review",
  },
  {
    quote:
      "I've been going to Phoenix Med Spa for 2 years. They are professional, friendly and do a great job, giving me a natural look, nothing extreme. I show up, tell them I need advice and they (gently) suggest what would make me look younger and better! Love them!!",
    name: "Sarah Davison",
    source: "Google review",
  },
  {
    quote:
      "Dr. Dillaway is the best ever, and makes me feel so comfortable every single visit. I had some botched Botox prior to seeing him, and comparing that to my visits with him - they are nowhere near the same level! I barely even feel when he injects me, and the price is right. Highly recommend, scheduling is a breeze too!",
    name: "Liv S",
    source: "Google review",
  },
  {
    quote:
      "Their approach and skill to enhance natural beauty not change your whole appearance. I am so happy with the results and I feel they did exactly what I wanted.",
    name: "Jen McCoy",
    source: "Google review",
  },
];
