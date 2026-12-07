export type Faq = { q: string; a: string };

export type Treatment = {
  slug: string;
  href: string;
  name: string;
  navName: string;
  category: "Injectables" | "Skin" | "Regenerative" | "Contour";
  eyebrow: string;
  h1: string;
  standfirst: string;
  intro: string[];
  image?: { src: string; alt: string };
  imageCaption?: string;
  concerns: string[];
  howItWorks: { title: string; body: string }[];
  expect: string[];
  downtime: string;
  safety: string[];
  pricing: { label: string; price: string; note?: string }[];
  pricingNote: string;
  faqs: Faq[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
};

export const treatments: Treatment[] = [
  {
    slug: "botox-and-dysport",
    href: "/botox-and-dysport",
    name: "Botox, Dysport & Daxxify",
    navName: "Botox, Dysport & Daxxify",
    category: "Injectables",
    eyebrow: "Neuromodulators",
    h1: "Expression, softened — not erased.",
    standfirst:
      "Prescription neuromodulators that relax the specific muscles creating frown lines, forehead lines and crow's feet. Planned conservatively, so you still look like you.",
    intro: [
      "Botox, Dysport and Daxxify are FDA-approved injectable neuromodulators. They temporarily reduce the movement of treated muscles, which softens dynamic lines — the ones that appear when you frown, squint or raise your brows.",
      "At Phoenix Medspa, treatment starts with a face-to-face assessment: what you see, what you want to change, and how much movement you are comfortable keeping. Dr. Paul Dillaway and our registered nurse injectors map the face before any product is drawn.",
      "The same medications are also used for selected medical concerns, including jaw clenching and grinding, excessive sweating, and certain headache or muscle-spasm patterns. These require an individual assessment; not every case is appropriate for in-clinic treatment.",
    ],
    image: {
      src: "/images/treatment-dr-paul.jpg",
      alt: "Dr. Paul Dillaway of Phoenix Medspa performing an injectable treatment in the clinic",
    },
    imageCaption: "Dr. Paul Dillaway, DO · Aesthetic injections",
    concerns: [
      "Frown lines between the brows",
      "Horizontal forehead lines",
      "Crow's feet and fine lines around the eyes",
      "Jaw clenching, grinding or a heavy masseter",
      "Excessive underarm or palm sweating",
      "Selected headache and muscle-spasm patterns",
    ],
    howItWorks: [
      {
        title: "A movement assessment",
        body: "We watch how your face moves at rest and in expression, then choose which muscles to treat — and which to leave alone. The goal is a softer line, not a frozen upper face.",
      },
      {
        title: "Small, targeted injections",
        body: "A fine needle delivers a small amount of medication into the selected muscles. Most people describe the sensation as a brief pinch. Treatment usually takes minutes, not hours.",
      },
      {
        title: "A staged result",
        body: "Neuromodulators do not work instantly. Lines begin to soften over the following days and the full effect develops over about two weeks. We can review your result and discuss a conservative touch-up if needed.",
      },
    ],
    expect: [
      "Arrive with clean skin if possible; let us know about blood thinners, supplements and recent injectables.",
      "We confirm your health history, goals and the product being used before treatment.",
      "You can usually return to work and normal activities the same day.",
      "Avoid strenuous exercise, alcohol and facial massage for the first 24 hours as a precaution.",
      "Full effect is typically assessed around two weeks after treatment.",
    ],
    downtime:
      "No planned downtime. Small pinpoint marks or mild bruising can occur and are usually easy to cover.",
    safety: [
      "Neuromodulators are prescription medicines. They are not appropriate during pregnancy or breastfeeding, or with certain neuromuscular conditions.",
      "Common, temporary effects include bruising, tenderness, headache and a heavy feeling in the treated area.",
      "Less common effects include asymmetry, eyelid or brow changes, and difficulty closing the eyes. Contact the clinic promptly if you notice any of these.",
      "Tell us about all medications, supplements and previous aesthetic treatments — especially if you have had filler or threads.",
      "This page is general information, not a substitute for an in-person medical assessment.",
    ],
    pricing: [
      { label: "Botox", price: "$9.99 / unit" },
      { label: "Dysport", price: "$3.33 / unit" },
      { label: "Daxxify", price: "$9.99 / unit" },
      { label: "New-client tox", price: "$9 / unit" },
      { label: "Teachers", price: "$9 / unit", note: "With valid school ID" },
    ],
    pricingNote:
      "Pricing is published by Phoenix Medspa and confirmed at booking. The number of units needed depends on your anatomy, expression and treatment history; it cannot be quoted accurately without an assessment.",
    faqs: [
      {
        q: "Which neuromodulator is right for me?",
        a: "It depends on your goals, treatment history and how you have responded before. Botox and Dysport are both well established; Daxxify is formulated for a longer interval between treatments. Your injector will explain the differences and recommend a starting point.",
      },
      {
        q: "Will I look frozen?",
        a: "That is not the goal. We assess your movement patterns and treat conservatively, preserving expression where it matters. If you want more softening at a follow-up, that can be discussed rather than over-treating on the first visit.",
      },
      {
        q: "How long do results last?",
        a: "Most people enjoy a softening for roughly three to four months. Daxxify may last longer for some patients. Individual response varies with the product, dose, muscle strength and metabolism.",
      },
      {
        q: "Can you treat jaw clenching or sweating?",
        a: "Yes, these are recognised uses of neuromodulators, but they require a proper assessment. We will discuss suitability, dosing and expected outcomes with you privately.",
      },
      {
        q: "What should I avoid after treatment?",
        a: "For the first 24 hours, avoid strenuous exercise, alcohol, facials, massage and lying face-down. These are general precautions. Your injector will give you specific aftercare instructions.",
      },
    ],
    related: ["info-filler", "prp-micrneedling", "pdo-threads"],
    seoTitle: "Botox, Dysport & Daxxify in Phoenix & Mesa",
    seoDescription:
      "Physician-led Botox, Dysport and Daxxify in Phoenix and Mesa, AZ. Natural-looking expression softening with transparent per-unit pricing. Book a consultation.",
  },
  {
    slug: "info-filler",
    href: "/info-filler",
    name: "Dermal Fillers",
    navName: "Dermal Fillers",
    category: "Injectables",
    eyebrow: "Volume & balance",
    h1: "Volume, balance, and definition — in your proportions.",
    standfirst:
      "Hyaluronic acid fillers for lips, cheeks, chin, jawline, smile lines and temples. Mapped to your face, not to a trend.",
    intro: [
      "Dermal fillers add volume beneath the skin. In the lips, they can refine shape and hydration; in the mid-face, they can restore support lost with age; along the jawline and chin, they can improve definition and balance.",
      "The syringe is only part of the result. Placement, depth and the amount used matter. Our injectors assess your facial proportions at rest and in expression, then explain what filler can — and cannot — change.",
      "Phoenix Medspa works with hyaluronic acid fillers as well as biostimulators such as Sculptra and Radiesse. They behave differently, last differently, and are not interchangeable. We will recommend a product based on the area and your goals.",
    ],
    image: {
      src: "/images/treatment-lip-filler.jpg",
      alt: "Close-up of a Phoenix Medspa injector performing a lip filler treatment",
    },
    imageCaption: "Lip filler · Phoenix Medspa",
    concerns: [
      "Lip shape, symmetry or hydration",
      "Nasolabial folds and smile lines",
      "Cheek volume loss",
      "Chin projection and lower-face balance",
      "Jawline definition",
      "Temple hollowing",
      "Selected scars and smokers' lines",
    ],
    howItWorks: [
      {
        title: "Facial mapping",
        body: "We look at proportion, bone structure, skin quality and movement. Your treatment plan may combine more than one area, or stage treatment over visits to keep results balanced.",
      },
      {
        title: "Product selection",
        body: "Different fillers are designed for different depths and movement. A soft, flexible product may suit the lips; a firmer support product may suit the cheek or jawline. We explain the choice before treatment.",
      },
      {
        title: "Gradual, reviewable change",
        body: "We prefer to build cautiously. Hyaluronic acid fillers can be reviewed at a follow-up, and can be dissolved with hyaluronidase if needed. Biostimulators such as Sculptra and Radiesse work differently and cannot be dissolved in the same way.",
      },
    ],
    expect: [
      "A consultation covering your goals, health history, allergies and previous filler.",
      "Consent and photographs where appropriate, with your permission.",
      "Topical numbing can be used for sensitive areas such as the lips.",
      "Swelling is expected after lip and under-eye treatment and usually settles over several days.",
      "Avoid dental work, facials and strenuous exercise for the first 24–48 hours.",
      "Follow-up review is available to assess healing and balance.",
    ],
    downtime:
      "Most people return to normal activity immediately. Lips and under-eye areas can swell for a few days; bruising is common and usually resolves within a week.",
    safety: [
      "Filler is a medical procedure. Vascular occlusion, infection, nodules and asymmetry are uncommon but recognised risks. Choose a trained, insured injector and seek urgent review for severe pain, blanching or vision changes.",
      "Tell us about cold sores, dental problems, autoimmune conditions, pregnancy or breastfeeding, and any previous filler or permanent implants.",
      "Hyaluronic acid fillers can be dissolved; Sculptra and Radiesse cannot. This is an important difference when choosing a product.",
      "Do not massage or manipulate the area unless your injector specifically instructs you to.",
      "This page is general information. Suitability is confirmed at an in-person consultation.",
    ],
    pricing: [
      { label: "Lip filler", price: "$399 / $699" },
      { label: "Smile line filler", price: "$699" },
      { label: "Chin filler", price: "$699" },
      { label: "Cheek filler", price: "$749" },
      { label: "Jawline filler", price: "$749" },
      { label: "Sculptra", price: "$699" },
      { label: "Radiesse", price: "$899" },
      { label: "Filler dissolver", price: "$199 / vial" },
    ],
    pricingNote:
      "Prices are per treatment area as published by Phoenix Medspa and are confirmed at booking. The amount of product needed varies. Your injector will give you a written plan and cost before treatment.",
    faqs: [
      {
        q: "How long does filler last?",
        a: "The clinic's published guidance is around one year for lips, smile lines and the area around the mouth, and up to about two years for cheeks, jawline, chin, temples and neck. Movement, product choice and individual metabolism all affect longevity.",
      },
      {
        q: "Will my lips look obvious?",
        a: "Our approach is incremental and proportion-led. We discuss shape, projection and hydration, and we would rather build in stages than overfill in one appointment. You can always add more after review; you cannot remove subtlety from an overdone result as easily.",
      },
      {
        q: "Is filler reversible?",
        a: "Hyaluronic acid fillers can be dissolved with hyaluronidase. Sculptra and Radiesse are not hyaluronic acid and cannot be dissolved the same way. Your product choice should be discussed before treatment.",
      },
      {
        q: "Does it hurt?",
        a: "Most fillers contain lidocaine and topical numbing is available. You may feel pressure, fullness or a brief sting. The lips and under-eye area tend to be more sensitive.",
      },
      {
        q: "Can I have filler before an event?",
        a: "Allow at least two weeks, ideally more, for swelling and bruising to settle. We do not recommend treating close to a wedding, photoshoot or important engagement.",
      },
    ],
    related: ["botox-and-dysport", "pdo-threads", "prf-ez-gel"],
    seoTitle: "Dermal Fillers & Lip Filler in Phoenix & Mesa",
    seoDescription:
      "Lip, cheek, chin and jawline filler in Phoenix and Mesa, AZ. Physician-led facial mapping, hyaluronic acid and biostimulator options, transparent pricing.",
  },
  {
    slug: "prp-micrneedling",
    href: "/prp-micrneedling",
    name: "PRP & PRF Microneedling",
    navName: "PRP & PRF Microneedling",
    category: "Regenerative",
    eyebrow: "Skin quality",
    h1: "Your skin, supported by your own biology.",
    standfirst:
      "Microneedling paired with platelet-rich plasma or fibrin from your blood — a regenerative approach to texture, fine lines and scars.",
    intro: [
      "Microneedling creates controlled micro-channels in the skin. PRP or PRF — prepared from a small sample of your own blood — is then applied to the treated area. The growth factors in plasma support the skin's natural repair response, including collagen and elastin production.",
      "This is a treatment for skin quality rather than volume. It can improve the appearance of fine lines, texture, acne scarring and under-eye crepiness, but it is not a substitute for filler, laser resurfacing or surgery.",
      "We use PRP and PRF prepared in-clinic. Your clinician will explain which is more appropriate for your skin and how many sessions to plan.",
    ],
    image: {
      src: "/images/results-prf-ez-gel-02.jpg",
      alt: "Phoenix Medspa patient before and after a PRF under-eye treatment",
    },
    imageCaption: "PRF under-eye result · Individual results vary",
    concerns: [
      "Fine lines and early laxity",
      "Rough or uneven texture",
      "Acne scarring",
      "Under-eye crepiness and hollowing",
      "Dullness and poor glow",
      "Stretch marks (selected cases)",
    ],
    howItWorks: [
      {
        title: "A small blood draw",
        body: "We collect a sample, spin it to concentrate the platelets and growth factors, and prepare it for use during your treatment.",
      },
      {
        title: "Microneedling",
        body: "A sterile device creates thousands of precise micro-channels at a controlled depth. Topical numbing is used to keep the experience comfortable.",
      },
      {
        title: "PRP or PRF application",
        body: "The concentrate is applied over the treated skin and may also be placed more precisely in selected under-eye or scarred areas. A course of sessions is usually recommended for best results.",
      },
    ],
    expect: [
      "Arrive with clean skin and avoid blood thinners or alcohol for 24 hours where medically appropriate.",
      "Numbing cream is applied before treatment; expect 20–30 minutes of prep.",
      "Skin will look flushed and feel warm immediately afterwards, similar to mild sunburn.",
      "Keep the skin clean and hydrated; use sun protection and avoid active ingredients for a few days.",
      "Plan treatments 4–6 weeks apart if you are having a series.",
    ],
    downtime:
      "Redness and mild swelling typically settle within one to three days. Some people look presentable the next day; others prefer a quiet day at home.",
    safety: [
      "PRP/PRF is prepared from your own blood, which reduces the risk of allergic reaction, but the procedure is not risk-free.",
      "Common temporary effects include redness, swelling, bruising, tenderness and mild peeling.",
      "Active skin infection, some blood disorders, certain medications and pregnancy may make treatment unsuitable. We review your history first.",
      "Results vary. PRP/PRF supports the skin's repair process; it does not guarantee a specific cosmetic outcome.",
      "This page is general information, not medical advice for your individual circumstances.",
    ],
    pricing: [
      { label: "PRP/PRF microneedling — under-eye", price: "$350" },
      { label: "PRP/PRF microneedling — full face", price: "$499" },
      { label: "PRF EZ Gel", price: "$450" },
      { label: "PRP/PRF hair restoration", price: "$350" },
    ],
    pricingNote:
      "Prices are published by Phoenix Medspa and confirmed at booking. A series is often recommended; the exact plan and total cost are discussed at consultation.",
    faqs: [
      {
        q: "What is the difference between PRP and PRF?",
        a: "Both are prepared from your blood. PRP is platelet-rich plasma; PRF is platelet-rich fibrin, which retains more of the fibrin matrix and releases growth factors over a longer period. The better choice depends on the area being treated and your clinician's assessment.",
      },
      {
        q: "How many sessions will I need?",
        a: "That depends on your skin concern and how you respond. Many plans involve a series of three or more sessions, spaced several weeks apart, followed by maintenance. We will give you a realistic plan rather than a fixed promise.",
      },
      {
        q: "Is it painful?",
        a: "Numbing cream makes most of the treatment tolerable. The under-eye area is more sensitive. You may feel prickling, pressure and warmth.",
      },
      {
        q: "Can I wear makeup afterwards?",
        a: "Wait at least 24 hours, and longer if the skin is still open or irritated. Use clean products and sun protection.",
      },
      {
        q: "Is PRP/PRF the same as filler?",
        a: "No. PRP/PRF supports skin quality and repair; it does not provide the structural volume of a dermal filler. Some patients combine both, but they are different treatments.",
      },
    ],
    related: ["prf-ez-gel", "info-prp", "info-facials"],
    seoTitle: "PRP & PRF Microneedling in Phoenix & Mesa",
    seoDescription:
      "PRP and PRF microneedling in Phoenix and Mesa, AZ for texture, scars and under-eye skin. Transparent pricing from $350. Book a skin consultation.",
  },
  {
    slug: "info-prp",
    href: "/info-prp",
    name: "PRP Hair Restoration",
    navName: "PRP Hair Restoration",
    category: "Regenerative",
    eyebrow: "Hair & scalp",
    h1: "A regenerative approach to thinning hair.",
    standfirst:
      "Platelet-rich plasma placed into the scalp to support the hair follicle environment — for selected types of hair thinning.",
    intro: [
      "PRP for hair restoration uses a concentrated preparation of your own platelets, injected into the scalp. The aim is to support blood supply and the follicle's environment, and to complement — not replace — a proper hair-loss assessment.",
      "Hair thinning has many causes, including genetics, hormones, medication, stress and nutritional deficiencies. Before treatment, we discuss your history and whether a medical work-up may be more appropriate.",
      "PRP is not a hair transplant and it does not create new follicles. It is a supportive treatment that some patients use alongside other approaches. Results vary, and we will be honest with you about what is realistic.",
    ],
    image: {
      src: "/images/treatment-prp-hair.jpg",
      alt: "Clinician at Phoenix Medspa performing a PRP injection into the scalp",
    },
    imageCaption: "PRP hair treatment · Phoenix Medspa",
    concerns: [
      "Early androgenetic hair thinning",
      "Diffuse shedding after a stressor or illness",
      "Thinning at the part or crown",
      "Support after hair transplantation (selected cases)",
    ],
    howItWorks: [
      {
        title: "Scalp and history assessment",
        body: "We look at the pattern of thinning, your medical history and any treatments you are already using. If the cause is unclear, we may recommend further evaluation before injecting.",
      },
      {
        title: "PRP preparation",
        body: "A small blood sample is spun to concentrate platelets and growth factors.",
      },
      {
        title: "Scalp injections",
        body: "Small injections are placed into the affected areas of the scalp. A series is typically planned, with maintenance depending on your response.",
      },
    ],
    expect: [
      "Avoid washing your hair for 24 hours before treatment if your clinician advises.",
      "Scalp injections cause brief discomfort; numbing is not usually required.",
      "Mild tenderness, pinpoint bleeding and swelling can occur.",
      "Avoid strenuous exercise and hair colouring for 24–48 hours.",
      "Photographs can help track change over months rather than weeks.",
    ],
    downtime:
      "Minimal. Most people return to work the same day; the scalp may be tender for a day or two.",
    safety: [
      "PRP is autologous, but injections still carry risks of bruising, infection, tenderness and temporary swelling.",
      "Active scalp infection, some blood disorders, certain medications and pregnancy may make treatment unsuitable.",
      "PRP is not a treatment for all hair loss. A correct diagnosis matters, and we may refer you for further assessment.",
      "Evidence for PRP in hair loss is mixed. We present it as a supportive option, not a guaranteed cure.",
      "This page is general information, not a substitute for medical advice.",
    ],
    pricing: [
      { label: "PRP/PRF hair restoration", price: "$350" },
      { label: "Orthopedic PRP — 1 injection", price: "$350", note: "Selected cases" },
      { label: "Orthopedic PRP — 2 injections", price: "$500", note: "Selected cases" },
    ],
    pricingNote:
      "Pricing is published by Phoenix Medspa and confirmed at booking. A series and maintenance plan may be recommended; total cost is discussed at consultation.",
    faqs: [
      {
        q: "How many sessions will I need?",
        a: "Many plans start with a series of sessions several weeks apart, followed by maintenance every few months. The exact schedule depends on your pattern of hair loss and response.",
      },
      {
        q: "When will I see a difference?",
        a: "Hair growth cycles are slow. Give any treatment at least three to six months before judging change, and use photographs taken in consistent lighting. PRP is not a quick fix.",
      },
      {
        q: "Is PRP better than minoxidil or finasteride?",
        a: "They are different approaches. Some patients combine PRP with medically proven treatments. We will discuss the evidence and refer you appropriately; we do not position PRP as a replacement for a diagnosis or prescribed therapy.",
      },
      {
        q: "Does it hurt?",
        a: "Scalp injections feel like brief pinpricks. Most people tolerate them without numbing. The scalp may be tender afterwards.",
      },
      {
        q: "Can I have PRP if I am losing hair diffusely?",
        a: "Possibly, but the cause matters. Diffuse shedding can be related to thyroid disease, iron deficiency, medication or stress. We may ask you to see your physician before proceeding.",
      },
    ],
    related: ["prp-micrneedling", "prf-ez-gel", "info-filler"],
    seoTitle: "PRP Hair Restoration in Phoenix & Mesa",
    seoDescription:
      "PRP hair restoration in Phoenix and Mesa, AZ. A supportive, honest approach to selected types of hair thinning. Transparent pricing from $350.",
  },
  {
    slug: "info-facials",
    href: "/info-facials",
    name: "BioRePeel Chemical Peel",
    navName: "BioRePeel",
    category: "Skin",
    eyebrow: "Medical-grade peel",
    h1: "A clearer, brighter surface — with minimal shedding.",
    standfirst:
      "BioRePeelCL3 is a medical-grade TCA peel formulated for a wide range of skin types and tones, with little to no visible peeling.",
    intro: [
      "BioRePeelCL3 is an Italian-made medical-grade peel used to exfoliate dead skin cells, support cell turnover and reveal a fresher surface. The clinic describes it as suitable for all skin types, tones and ages, with zero to minimal skin shedding.",
      "It is used for sun damage, blemishes, hyperpigmentation, scarring, rosacea, enlarged pores, melasma and general skin rejuvenation. Unlike some peels, it is not photosensitive, so treatment can continue year-round — although daily sun protection remains essential.",
      "A course is usually recommended. The clinic's published guidance is four to six sessions, spaced seven to ten days apart, depending on the severity of the concern.",
    ],
    concerns: [
      "Dullness and uneven tone",
      "Sun damage and pigmentation",
      "Melasma",
      "Acne and blemishes",
      "Enlarged pores",
      "Fine lines",
      "Selected scarring",
    ],
    howItWorks: [
      {
        title: "Skin preparation",
        body: "The skin is cleansed and degreased. Your clinician reviews your history, recent sun exposure, active skin products and any cold sores.",
      },
      {
        title: "The peel",
        body: "BioRePeel is applied in a controlled layer. You may feel tingling or warmth. The protocol is timed and neutralised according to your skin's response.",
      },
      {
        title: "Repair and protection",
        body: "Aftercare focuses on gentle hydration and sun protection. Most people can return to normal activities the same day, with makeup typically avoided for the remainder of the day.",
      },
    ],
    expect: [
      "Avoid retinoids, acids and exfoliants for several days before treatment unless advised otherwise.",
      "Tell us about cold sores, recent waxing, laser or injectable treatments.",
      "Expect warmth and mild redness immediately after the peel.",
      "Use a gentle moisturiser and broad-spectrum SPF; avoid picking or scrubbing.",
      "Plan sessions seven to ten days apart if you are having a course.",
    ],
    downtime:
      "Little to none for most people. Mild redness may settle within hours; some experience light flaking rather than visible peeling.",
    safety: [
      "This is a medical-grade peel and should be performed by a trained clinician after a skin assessment.",
      "Temporary redness, tightness, dryness and sensitivity are common. Pigment changes and cold-sore reactivation are possible.",
      "Not suitable during pregnancy or breastfeeding, or with active skin infection, open wounds or recent isotretinoin use without medical clearance.",
      "Stop retinoids, exfoliating acids and waxing before treatment as directed.",
      "Sun protection is essential, even though the peel itself is not photosensitive.",
    ],
    pricing: [
      { label: "First treatment", price: "$199", note: "Regular price $250" },
      { label: "3 treatments", price: "$599" },
      { label: "4 treatments", price: "$799" },
    ],
    pricingNote:
      "Prices are published by Phoenix Medspa and confirmed at booking. A course is usually recommended; your clinician will confirm how many sessions are appropriate.",
    faqs: [
      {
        q: "Will my skin actually peel?",
        a: "The clinic describes BioRePeel as having zero to minimal shedding. Some patients notice light flaking rather than a dramatic peel. Results and reactions vary with skin type and protocol.",
      },
      {
        q: "Is it safe for darker skin tones?",
        a: "The clinic states that BioRePeel is suitable for all skin types and tones. Pigment changes are still a risk with any medical peel, so a careful assessment and aftercare matter. We will discuss your individual risk.",
      },
      {
        q: "How soon will I see results?",
        a: "Many people notice a brighter, smoother surface after the first session. Pigmentation and texture usually improve gradually over a course.",
      },
      {
        q: "Can I have a peel in summer?",
        a: "BioRePeel is described as non-photosensitive and suitable year-round. You should still use daily broad-spectrum sun protection and avoid deliberate tanning.",
      },
      {
        q: "Can I combine it with injectables?",
        a: "Often yes, but timing matters. We will sequence treatments so the skin has time to recover. Tell your clinician about any recent injectables, laser or waxing.",
      },
    ],
    related: ["prp-micrneedling", "prf-ez-gel", "info-filler"],
    seoTitle: "BioRePeel Chemical Peel in Phoenix & Mesa",
    seoDescription:
      "BioRePeelCL3 medical-grade chemical peels in Phoenix and Mesa, AZ. Brighten tone, texture and pigmentation with minimal shedding. From $199.",
  },
  {
    slug: "prf-ez-gel",
    href: "/prf-ez-gel",
    name: "PRF EZ Gel",
    navName: "PRF EZ Gel",
    category: "Regenerative",
    eyebrow: "Under-eye & skin support",
    h1: "Under-eye support, from your own blood.",
    standfirst:
      "A platelet-rich fibrin gel prepared in-clinic and placed beneath the skin to support hollowing, crepiness and tired-looking under-eyes.",
    intro: [
      "PRF EZ Gel is made from your own blood. The fibrin matrix is prepared into a gel and placed beneath the skin to support areas where volume and skin quality have changed — most commonly the under-eye hollows and tear-trough area.",
      "It is not a dermal filler. PRF is softer, is gradually absorbed, and works by supporting the tissue environment rather than adding structural volume. It can be a considered option for patients who want a regenerative approach or who are not ready for filler.",
      "The under-eye area is delicate. Suitability depends on your anatomy, allergies, medical history and expectations. We assess this carefully before recommending treatment.",
    ],
    image: {
      src: "/images/results-prf-ez-gel-01.jpg",
      alt: "Patient's cheeks before and after PRF EZ Gel treatment at Phoenix Medspa",
    },
    imageCaption: "PRF EZ Gel · Treated vs untreated · Individual results vary",
    concerns: [
      "Under-eye hollowing",
      "Thin or crepey under-eye skin",
      "Early volume loss in the cheeks",
      "A tired appearance that makeup does not correct",
      "Patients seeking a regenerative alternative to filler",
    ],
    howItWorks: [
      {
        title: "Blood draw and preparation",
        body: "A small sample is taken and processed to create the fibrin gel. This happens in-clinic on the day of treatment.",
      },
      {
        title: "Assessment and marking",
        body: "We assess the under-eye area, cheek support and skin thickness. Not every hollow is suitable for PRF; some are better addressed with filler, fat transfer or surgery.",
      },
      {
        title: "Precise placement",
        body: "The gel is placed in small amounts using a fine needle or cannula. Under-eye treatment requires patience and a conservative technique.",
      },
    ],
    expect: [
      "Avoid blood thinners and alcohol for 24 hours where medically appropriate.",
      "Numbing cream is applied; the under-eye area is sensitive.",
      "Expect swelling and possible bruising for several days.",
      "Sleep with your head elevated for the first night and avoid strenuous exercise.",
      "A follow-up review is arranged to assess the result.",
    ],
    downtime:
      "Swelling and bruising are common for three to seven days. Some patients prefer to schedule treatment when they have a quiet week.",
    safety: [
      "Because PRF is autologous, allergic reaction risk is low, but bruising, swelling, nodules, contour irregularity and infection are possible.",
      "The under-eye area has thin skin and important anatomy; treatment should only be performed by an experienced clinician.",
      "PRF is not appropriate for every under-eye concern. We may recommend a different approach or no treatment.",
      "Results are gradual and variable; PRF does not provide the predictable volume of hyaluronic acid filler.",
      "This page is general information, not medical advice.",
    ],
    pricing: [
      { label: "PRF EZ Gel", price: "$450" },
      { label: "Published special", price: "$350", note: "Confirm current availability" },
    ],
    pricingNote:
      "Pricing is published by Phoenix Medspa and confirmed at booking. The number of sessions depends on the area and your response.",
    faqs: [
      {
        q: "Is PRF EZ Gel the same as filler?",
        a: "No. PRF is a fibrin gel made from your blood. It supports tissue rather than adding the structural volume of hyaluronic acid filler. It is softer and is gradually absorbed.",
      },
      {
        q: "How long does it last?",
        a: "Because it is derived from your own blood and remodels over time, durability varies. Many patients plan a series or maintenance. We will discuss realistic expectations for your under-eye anatomy.",
      },
      {
        q: "Is it safe for the under-eye area?",
        a: "It is used in this area by trained clinicians, but the under-eye is delicate. Bruising, swelling and contour issues can occur. A careful assessment is essential.",
      },
      {
        q: "Will it fix dark circles?",
        a: "Dark circles have several causes, including pigment, vessels, shadowing and hollowing. PRF may help with hollowing and skin quality, but it will not necessarily change pigmentation. We will assess which component is dominant.",
      },
      {
        q: "How many sessions will I need?",
        a: "Some patients start with one session and review; others plan a short series. Your clinician will recommend a plan based on the area and your response.",
      },
    ],
    related: ["prp-micrneedling", "info-filler", "info-prp"],
    seoTitle: "PRF EZ Gel Under-Eye Treatment in Phoenix",
    seoDescription:
      "PRF EZ Gel in Phoenix and Mesa, AZ. A regenerative under-eye and skin-support treatment made from your own blood. Transparent pricing. Book a consultation.",
  },
  {
    slug: "pdo-threads",
    href: "/pdo-threads",
    name: "PDO & Mono Threads",
    navName: "PDO & Mono Threads",
    category: "Contour",
    eyebrow: "Non-surgical lift",
    h1: "A lift without surgery — with realistic expectations.",
    standfirst:
      "Dissolvable PDO threads for targeted lifting and tightening. A technique-led treatment for selected patients, not a facelift replacement.",
    intro: [
      "PDO threads are fine, dissolvable sutures placed beneath the skin. Barbed threads are designed to grip and lift; smooth mono threads are used to support tightening and rejuvenation without the lifting action of barbs.",
      "Threads are highly technique-dependent. The result depends on patient selection, thread placement, the number of threads used and how your tissues respond. They are not a substitute for a surgical facelift, and they are not appropriate for every face.",
      "At Phoenix Medspa, thread treatment is planned after a face-to-face assessment of laxity, tissue thickness and your goals. We will tell you if a different approach would serve you better.",
    ],
    image: {
      src: "/images/treatment-injector.jpg",
      alt: "Phoenix Medspa clinician treating a patient's lower face",
    },
    imageCaption: "Aesthetic treatment · Phoenix Medspa",
    concerns: [
      "Early jowling and lower-face laxity",
      "Mild brow or mid-face descent",
      "Skin laxity in selected areas",
      "Patients wanting a non-surgical option with modest expectations",
    ],
    howItWorks: [
      {
        title: "Assessment",
        body: "We assess skin laxity, facial volume and your medical history. Threads work best on suitable tissue; they cannot replace lost bone or significant volume.",
      },
      {
        title: "Placement",
        body: "Local anaesthetic is used. Threads are introduced through small entry points and positioned to support or tighten the treated area.",
      },
      {
        title: "Settling",
        body: "The threads dissolve over months while the support and collagen response develop. Swelling and tenderness are expected initially.",
      },
    ],
    expect: [
      "Avoid dental work and facial treatments for two weeks before, where possible.",
      "Arrive without makeup and with a light meal.",
      "Expect swelling, tightness and possible bruising for several days.",
      "Avoid excessive facial movement, massage and sleeping face-down for two weeks.",
      "Follow-up is arranged to check healing and thread position.",
    ],
    downtime:
      "Plan for three to seven days of visible swelling and tenderness. Some patients take a few days off work.",
    safety: [
      "Risks include bruising, swelling, pain, dimpling, thread visibility, thread migration, infection and asymmetry.",
      "Threads are not suitable during pregnancy or breastfeeding, with active infection, or with certain autoimmune and bleeding conditions.",
      "The result is temporary and technique-dependent. It is not equivalent to a surgical facelift.",
      "Seek urgent care for severe pain, spreading redness, fever or visible thread extrusion.",
      "This page is general information; suitability is determined at consultation.",
    ],
    pricing: [
      { label: "PDO threads", price: "$199 / thread" },
      { label: "Mono threads", price: "$50 / thread" },
      { label: "Body threads", price: "$40 / thread" },
      { label: "Threads breast lift", price: "$1,500" },
    ],
    pricingNote:
      "Prices are per thread as published by Phoenix Medspa and confirmed at booking. The number of threads required is determined after assessment; a quote is provided before treatment.",
    faqs: [
      {
        q: "How long do thread results last?",
        a: "Threads dissolve over several months, while the collagen response may continue for longer. Longevity varies with the technique, area and individual. We will give you a realistic estimate after assessment.",
      },
      {
        q: "Is it painful?",
        a: "Local anaesthetic is used. Most people feel pressure and pulling rather than sharp pain. Tenderness afterwards is common.",
      },
      {
        q: "Can threads replace a facelift?",
        a: "No. Threads can offer a modest, temporary lift in selected patients. Significant laxity, jowling or volume loss is better addressed surgically. We will be direct with you about the limits.",
      },
      {
        q: "What is the difference between PDO and mono threads?",
        a: "PDO barbed threads are designed to grip and lift tissue. Mono threads are smooth and used for tightening and rejuvenation without a lifting action.",
      },
      {
        q: "Can I combine threads with filler or Botox?",
        a: "Sometimes, but sequencing matters. We will plan treatments so that swelling and product placement do not interfere with each other.",
      },
    ],
    related: ["info-filler", "botox-and-dysport", "kybella-lipodissolve"],
    seoTitle: "PDO & Mono Threads in Phoenix & Mesa",
    seoDescription:
      "PDO and mono thread treatments in Phoenix and Mesa, AZ. A technique-led, non-surgical option for selected laxity. Transparent per-thread pricing.",
  },
  {
    slug: "kybella-lipodissolve",
    href: "/kybella-lipodissolve",
    name: "Kybella & Lipodissolve",
    navName: "Kybella & Lipodissolve",
    category: "Contour",
    eyebrow: "Injectable contouring",
    h1: "Contour, without the operating room.",
    standfirst:
      "Injectable options for stubborn fullness under the chin and selected body areas — with a clear explanation of what each product is, and is not.",
    intro: [
      "Kybella is an FDA-approved injectable (deoxycholic acid) used to destroy fat cells under the chin. It is a treatment for submental fullness, not a weight-loss treatment, and the result develops over a series of sessions.",
      "Lipodissolve is a different injectable protocol used by some clinics for fat reduction in the neck, stomach, hips, thighs and back. It is not FDA-approved for fat reduction, and its regulation and evidence differ from Kybella. We explain this distinction clearly so you can make an informed decision.",
      "Neither treatment is a substitute for a healthy weight, a surgical lift or skin-tightening procedure. Suitability depends on your anatomy, skin quality and expectations.",
    ],
    concerns: [
      "Submental fullness under the chin",
      "A softer jawline caused by fat rather than skin laxity",
      "Selected stubborn body areas",
      "Patients seeking a non-surgical contouring option",
    ],
    howItWorks: [
      {
        title: "Assessment",
        body: "We distinguish fat from skin laxity and muscle. Kybella works on fat; it will not tighten loose skin or correct a deep neck band.",
      },
      {
        title: "Injections",
        body: "A grid is marked and small injections are placed into the fat layer. Numbing and ice are used for comfort.",
      },
      {
        title: "Swelling and review",
        body: "Swelling is expected and can be significant for the first week. The area is reviewed before planning further sessions.",
      },
    ],
    expect: [
      "Avoid blood thinners and alcohol for 24 hours where medically appropriate.",
      "Expect pronounced swelling under the chin for several days.",
      "Avoid strenuous exercise and tight collars immediately afterwards.",
      "Most patients need more than one session; the interval is planned individually.",
      "Final contour develops over weeks to months as the fat is cleared.",
    ],
    downtime:
      "Swelling is the main downtime — often noticeable for a week or more after Kybella. Plan around social events.",
    safety: [
      "Kybella is FDA-approved for submental fat; Lipodissolve is not FDA-approved for fat reduction. Ask which product is being recommended and why.",
      "Risks include swelling, bruising, pain, numbness, hardness, nodules, asymmetry, infection and nerve injury.",
      "Not suitable during pregnancy or breastfeeding, or with active infection or certain medical conditions.",
      "Kybella is not for fat outside the submental area; body contouring with Lipodissolve requires a separate, careful discussion.",
      "This page is general information, not medical advice.",
    ],
    pricing: [
      { label: "Kybella", price: "$799" },
      { label: "Lipodissolve", price: "$399" },
    ],
    pricingNote:
      "Pricing is published by Phoenix Medspa and confirmed at booking. The number of sessions depends on the area and response; a plan and quote are provided after assessment.",
    faqs: [
      {
        q: "Is Kybella the same as Lipodissolve?",
        a: "No. Kybella is an FDA-approved deoxycholic acid product for submental fat. Lipodissolve is a different injectable protocol and is not FDA-approved for fat reduction. We will explain the difference and the evidence before treatment.",
      },
      {
        q: "How many sessions will I need?",
        a: "Kybella typically requires more than one session. The exact number depends on the amount of submental fat and your response. We review before adding more.",
      },
      {
        q: "Will it tighten loose skin?",
        a: "No. These treatments reduce fat; they do not remove skin. If laxity is the main concern, a surgical opinion may be more appropriate.",
      },
      {
        q: "How much swelling should I expect?",
        a: "Kybella causes noticeable swelling under the chin, often for a week or more. This is part of the expected response but can be socially inconvenient.",
      },
      {
        q: "Is this a weight-loss treatment?",
        a: "No. It is a localized contouring treatment for suitable patients, not a substitute for weight management.",
      },
    ],
    related: ["pdo-threads", "info-filler", "botox-and-dysport"],
    seoTitle: "Kybella & Lipodissolve in Phoenix & Mesa",
    seoDescription:
      "Kybella and Lipodissolve injectable contouring in Phoenix and Mesa, AZ. A clear, honest explanation of the difference, risks and pricing.",
  },
];

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}

export const treatmentOptions = treatments.map((t) => ({
  label: t.name,
  value: t.name,
}));
