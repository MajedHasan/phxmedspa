import type { Faq } from "@/lib/treatments";

export const consultationFaqs: Faq[] = [
  {
    q: "What happens at a consultation?",
    a: "We review your goals, health history, medications, allergies and previous aesthetic treatments. Your injector assesses facial proportions and movement, explains which options are appropriate, and gives you a plan with pricing. You are not required to treat on the same day.",
  },
  {
    q: "Who will perform my treatment?",
    a: "Depending on the location, treatment and your preference, you may be treated by Dr. Paul Dillaway, DO, Refel Seleem, RN, or Kelsey Jueth, RN. The booking system shows availability by location. If you have a preference, tell us when you book.",
  },
  {
    q: "How much will my treatment cost?",
    a: "Our published pricing is listed on each treatment page, but the amount of product needed varies. At consultation you receive a plan and a total before treatment. Unit prices are not a quote for a complete result.",
  },
  {
    q: "Will I look overdone?",
    a: "That is not the goal. We plan conservatively, preserve expression where it matters, and would rather review and add than over-treat in one appointment. You can stop at any point.",
  },
  {
    q: "Is there downtime?",
    a: "It depends on the treatment. Neuromodulators and most fillers have little planned downtime; lips and under-eye treatment can swell; peels may cause mild flaking; threads and Kybella involve more noticeable recovery. Each treatment page explains what to expect.",
  },
  {
    q: "How do I book?",
    a: "Book online through our scheduling system, or call or text (480) 326-7477. Online booking lets you choose a location, treatment and time. If you are unsure which treatment to select, choose a consultation or call us.",
  },
];

export const fullFaqs: { group: string; items: Faq[] }[] = [
  {
    group: "Before you book",
    items: [
      ...consultationFaqs,
      {
        q: "Do I need a consultation before treatment?",
        a: "Some treatments can be booked directly, but an assessment is always part of the appointment. For filler, threads, Kybella and regenerative treatments, we recommend a consultation first so that suitability and cost can be discussed without time pressure.",
      },
      {
        q: "Can I request a specific injector?",
        a: "Yes, subject to availability. Dr. Dillaway sees patients in Phoenix and Miami; Refel sees patients in Phoenix; Kelsey sees patients in Mesa. Tell us your preference when booking.",
      },
    ],
  },
  {
    group: "Safety and suitability",
    items: [
      {
        q: "Are these treatments safe?",
        a: "All injectable and energy-based treatments carry risks. We review your health history and medications, explain the specific risks of your proposed treatment, and provide aftercare instructions. No cosmetic treatment is risk-free, and no clinician can guarantee a result.",
      },
      {
        q: "What if I am pregnant or breastfeeding?",
        a: "Tell us before booking. Many aesthetic injectables and peels are not appropriate during pregnancy or breastfeeding, and we may defer treatment. We will explain which options, if any, are suitable.",
      },
      {
        q: "Can I have treatment if I take blood thinners?",
        a: "It depends on the medication and the treatment. Tell us about all prescriptions, supplements and recent procedures. We may ask you to coordinate with your prescribing physician before treatment.",
      },
      {
        q: "What are the risks of dermal filler?",
        a: "Common effects include bruising, swelling and tenderness. Less common but serious risks include vascular occlusion, infection, nodules and asymmetry. Seek urgent review for severe pain, blanching, blistering or vision changes. Hyaluronic acid filler can be dissolved; Sculptra and Radiesse cannot.",
      },
      {
        q: "Is Lipodissolve FDA-approved?",
        a: "No. Lipodissolve is not FDA-approved for fat reduction. Kybella (deoxycholic acid) is FDA-approved for submental fat. We explain the difference, the evidence and the risks so you can make an informed choice.",
      },
    ],
  },
  {
    group: "Payment and insurance",
    items: [
      {
        q: "Do you offer financing?",
        a: "Yes. Phoenix Medspa offers Cherry payment plans and accepts the CareCredit credit card, alongside major credit and debit cards, Apple Pay, Venmo, Zelle and cash. Alle and Aspire rewards are also accepted. Approval and terms are set by the financing provider.",
      },
      {
        q: "Does insurance cover aesthetic treatment?",
        a: "Cosmetic treatments are generally not covered by insurance. Some medically indicated treatments may be different, but coverage is determined by your insurer. We do not claim that aesthetic care is insurance-covered.",
      },
      {
        q: "Are prices the same at both locations?",
        a: "Pricing is published by Phoenix Medspa and may vary by treatment, provider or promotion. Confirm the price for your chosen location and provider when booking. If you see two different prices for the same treatment, ask us to clarify before you pay.",
      },
    ],
  },
  {
    group: "Practical questions",
    items: [
      {
        q: "Where are you located?",
        a: "Phoenix: 3115 E Indian School Rd, Suite 51, Phoenix, AZ 85016. Mesa: 1061 N Dobson Rd, #110, Suite 5, Mesa, AZ 85201. Both are inside Salon Boutique. Use the directions links on our Locations page.",
      },
      {
        q: "Do you see patients in Miami?",
        a: "Dr. Dillaway lives in Miami and travels to Phoenix monthly. For Miami availability, contact the clinic directly so the team can confirm his schedule and whether an appointment is possible.",
      },
      {
        q: "Do you treat men?",
        a: "Yes. Our aesthetic treatments are for adults of all genders. Treatment planning is based on anatomy, goals and medical suitability, not gender.",
      },
      {
        q: "Can I bring a friend or family member?",
        a: "Please ask when booking. Treatment rooms are small, and some appointments are better attended alone. We will accommodate where we can.",
      },
      {
        q: "What is your cancellation policy?",
        a: "Cancellation and deposit terms were not published on the original website. Please confirm the current policy when you book; we have not invented one here.",
      },
    ],
  },
];
