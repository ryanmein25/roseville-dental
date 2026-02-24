export interface Treatment {
  slug: string;
  name: string;
  shortDescription: string;
  heroDescription: string;
  icon: string;
  category: "cosmetic" | "general" | "restorative" | "children" | "emergency" | "specialist";
  metaTitle: string;
  metaDescription: string;
  whatIsIt: string[];
  whoIsItFor: string[];
  whatToExpect: { step: number; title: string; description: string }[];
  benefits: { title: string; description: string }[];
  costGuide: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const treatments: Treatment[] = [
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    shortDescription: "Brighten your smile with professional whitening treatments tailored to your needs.",
    heroDescription: "Achieve a brighter, more confident smile with our professional teeth whitening treatments in Gloucester.",
    icon: "Sparkles",
    category: "cosmetic",
    metaTitle: "Teeth Whitening in Gloucester | Roseville House Dental Practice",
    metaDescription: "Professional teeth whitening in Gloucester. Safe, effective whitening treatments at Roseville House Dental Practice. Book your consultation today.",
    whatIsIt: [
      "Professional teeth whitening is a safe, effective cosmetic treatment that lightens the natural colour of your teeth without removing any tooth surface.",
      "At Roseville House, we offer both in-practice and take-home whitening options, allowing you to choose the approach that best fits your lifestyle.",
      "Unlike over-the-counter products, professional whitening uses carefully controlled concentrations of bleaching agents, ensuring safe and even results under dental supervision.",
    ],
    whoIsItFor: [
      "Adults who want to brighten their smile for a special occasion or simply to boost their confidence",
      "Patients with teeth that have become stained or discoloured over time from tea, coffee, red wine, or smoking",
      "Anyone looking for a non-invasive way to refresh their appearance",
    ],
    whatToExpect: [
      { step: 1, title: "Consultation", description: "We assess your teeth and discuss your desired shade. We take impressions for custom-fitted whitening trays." },
      { step: 2, title: "Custom Trays", description: "Your bespoke whitening trays are created to fit perfectly over your teeth for comfortable, even whitening." },
      { step: 3, title: "Treatment", description: "Apply the professional whitening gel to your trays and wear them as directed — typically for a few hours daily over 2–3 weeks." },
      { step: 4, title: "Results", description: "Enjoy a noticeably brighter smile. We review your results and advise on maintaining your new shade." },
    ],
    benefits: [
      { title: "Professionally Supervised", description: "Carried out under dental supervision for safe, predictable results." },
      { title: "Custom-Fitted Trays", description: "Made specifically for your teeth to ensure even whitening and comfort." },
      { title: "Long-Lasting Results", description: "With proper care, results can last 1–3 years." },
      { title: "Non-Invasive", description: "No drilling, no injections — a completely painless treatment." },
    ],
    costGuide: "From £295",
    faqs: [
      { question: "Is teeth whitening safe?", answer: "Yes, when carried out under professional supervision, teeth whitening is completely safe. We use dental-grade products that have been thoroughly tested and approved." },
      { question: "How long does whitening last?", answer: "Results typically last between 1 and 3 years, depending on your diet and lifestyle. Occasional top-ups can maintain your brightness." },
      { question: "Will whitening damage my teeth?", answer: "No. Professional whitening does not damage the tooth structure. Some patients experience temporary sensitivity, which resolves within a few days." },
      { question: "Can I whiten my teeth if I have crowns or veneers?", answer: "Whitening only works on natural teeth. If you have visible crowns or veneers, we can discuss options to ensure an even shade across your smile." },
      { question: "How white will my teeth get?", answer: "Results vary by individual, but most patients achieve several shades lighter. We will discuss realistic expectations during your consultation." },
    ],
    relatedSlugs: ["cosmetic-dentistry", "dental-implants", "orthodontics"],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortDescription: "Replace missing teeth with permanent, natural-looking dental implants.",
    heroDescription: "Permanent, natural-looking tooth replacements from experienced implant dentists in Gloucester.",
    icon: "CircleDot",
    category: "restorative",
    metaTitle: "Dental Implants in Gloucester | Roseville House Dental Practice",
    metaDescription: "Expert dental implants in Gloucester. Permanent, natural-looking tooth replacements at Roseville House Dental Practice. Book your consultation.",
    whatIsIt: [
      "A dental implant is a small titanium post that is surgically placed into the jawbone to replace the root of a missing tooth. Once healed, a natural-looking crown is attached to the implant.",
      "Implants are the gold standard for replacing missing teeth because they look, feel, and function just like your natural teeth.",
      "At Roseville House, our experienced team provides the full implant journey — from consultation and planning through to placement and final restoration.",
    ],
    whoIsItFor: [
      "Patients with one or more missing teeth who want a permanent, fixed solution",
      "Those who find dentures uncomfortable or inconvenient",
      "Anyone who wants to restore their ability to eat, speak, and smile with confidence",
    ],
    whatToExpect: [
      { step: 1, title: "Consultation & Planning", description: "Detailed assessment including X-rays and digital scans. We create a personalised treatment plan." },
      { step: 2, title: "Implant Placement", description: "The titanium implant post is placed into the jawbone under local anaesthetic. The procedure is comfortable and well-tolerated." },
      { step: 3, title: "Healing Period", description: "Over 3–6 months, the implant fuses with the jawbone in a process called osseointegration." },
      { step: 4, title: "Crown Fitting", description: "Once fully healed, a custom-made, natural-looking crown is attached to complete your new tooth." },
    ],
    benefits: [
      { title: "Permanent Solution", description: "Implants are designed to last a lifetime with proper care." },
      { title: "Natural Appearance", description: "Custom crowns are matched to your existing teeth for a seamless result." },
      { title: "Preserves Bone", description: "Implants stimulate the jawbone, preventing the bone loss that occurs with missing teeth." },
      { title: "No Impact on Adjacent Teeth", description: "Unlike bridges, implants do not require altering neighbouring healthy teeth." },
    ],
    costGuide: "From £2,500 per implant",
    faqs: [
      { question: "Is the implant procedure painful?", answer: "The procedure is carried out under local anaesthetic, so you should not feel pain during placement. Most patients report less discomfort than expected, and any post-operative soreness is manageable with over-the-counter painkillers." },
      { question: "How long do dental implants last?", answer: "With proper oral hygiene and regular dental check-ups, implants can last a lifetime. The crown may need replacing after 10–15 years due to normal wear." },
      { question: "Am I suitable for implants?", answer: "Most adults with good general health are suitable. We assess bone density and overall oral health during your consultation. Even if bone loss has occurred, bone grafting may make implants possible." },
      { question: "How long does the full process take?", answer: "From initial placement to final crown, the process typically takes 3–6 months to allow for healing. During this time, temporary restorations ensure you are never without teeth." },
      { question: "Can I have implants if I wear dentures?", answer: "Absolutely. Many patients switch from dentures to implants for improved comfort and confidence. Implants can also be used to secure loose dentures." },
    ],
    relatedSlugs: ["cosmetic-dentistry", "general-dentistry", "root-canal"],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortDescription: "Transform your smile with veneers, bonding, and complete smile makeovers.",
    heroDescription: "Expert cosmetic dentistry in Gloucester — veneers, bonding, and complete smile transformations.",
    icon: "Smile",
    category: "cosmetic",
    metaTitle: "Cosmetic Dentistry in Gloucester | Roseville House Dental Practice",
    metaDescription: "Transform your smile with cosmetic dentistry in Gloucester. Veneers, bonding, and smile makeovers at Roseville House Dental Practice.",
    whatIsIt: [
      "Cosmetic dentistry encompasses a range of treatments designed to improve the appearance of your teeth and smile. From subtle changes to major transformations, we tailor every treatment to your goals.",
      "Our cosmetic treatments include porcelain veneers, composite bonding, tooth contouring, and complete smile makeovers — all delivered with precision and artistry.",
      "At Roseville House, we believe everyone deserves a smile they feel proud of. We combine clinical expertise with an eye for aesthetics to deliver beautiful, natural-looking results.",
    ],
    whoIsItFor: [
      "Anyone who feels self-conscious about the appearance of their teeth",
      "Patients with chipped, cracked, stained, or uneven teeth",
      "Those looking for a complete smile transformation for a special occasion or simply for themselves",
    ],
    whatToExpect: [
      { step: 1, title: "Smile Consultation", description: "We discuss your goals, assess your teeth, and explore the treatment options best suited to achieving your ideal smile." },
      { step: 2, title: "Treatment Planning", description: "Using digital imaging, we can show you a preview of your expected results before any treatment begins." },
      { step: 3, title: "Treatment", description: "Whether it is veneers, bonding, or a combination — we carry out your treatment with precision and care." },
      { step: 4, title: "Your New Smile", description: "We reveal your results and provide guidance on maintaining your beautiful new smile long-term." },
    ],
    benefits: [
      { title: "Tailored to You", description: "Every treatment plan is unique and designed around your specific goals." },
      { title: "Natural-Looking Results", description: "We prioritise results that enhance your natural appearance, not mask it." },
      { title: "Boost in Confidence", description: "Patients consistently report a significant boost in self-confidence after treatment." },
      { title: "Minimally Invasive Options", description: "Many cosmetic treatments require little or no removal of natural tooth structure." },
    ],
    costGuide: "From £195 (composite bonding) / From £595 (porcelain veneers)",
    faqs: [
      { question: "What is the difference between veneers and bonding?", answer: "Veneers are thin porcelain shells custom-made and bonded to the front of your teeth — they are highly durable and stain-resistant. Bonding uses composite resin applied directly to the tooth and sculpted by hand. Bonding is more affordable and can be done in a single visit, while veneers offer a more permanent, refined result." },
      { question: "How long do veneers last?", answer: "Porcelain veneers typically last 10–15 years or more with proper care. Composite bonding may need refreshing every 5–7 years." },
      { question: "Will cosmetic treatment damage my teeth?", answer: "Modern cosmetic dentistry is designed to be minimally invasive. For veneers, a very thin layer of enamel is removed. For bonding, no enamel removal is needed at all." },
      { question: "Can cosmetic dentistry fix gaps between teeth?", answer: "Yes. Both veneers and bonding can effectively close gaps between teeth. We will advise on the best option for your specific case." },
      { question: "How do I know which treatment is right for me?", answer: "Book a smile consultation with us. We will assess your teeth, listen to your goals, and recommend the most suitable treatment plan for you." },
    ],
    relatedSlugs: ["teeth-whitening", "orthodontics", "dental-implants"],
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    shortDescription: "Straighten your teeth with modern braces and clear aligner options.",
    heroDescription: "Modern orthodontic treatments in Gloucester — from discreet clear aligners to fixed braces.",
    icon: "AlignCenter",
    category: "specialist",
    metaTitle: "Orthodontics & Braces in Gloucester | Roseville House Dental Practice",
    metaDescription: "Straighten your teeth with orthodontics in Gloucester. Clear aligners and braces at Roseville House Dental Practice. Book your consultation.",
    whatIsIt: [
      "Orthodontic treatment straightens or moves teeth into a better position, improving their appearance and how they work. It can also help to look after the long-term health of your teeth and gums.",
      "At Roseville House, we offer a range of orthodontic options for adults and teenagers, including discreet clear aligners and traditional fixed braces.",
      "Straighter teeth are not just about aesthetics — properly aligned teeth are easier to clean, reducing the risk of decay and gum disease.",
    ],
    whoIsItFor: [
      "Adults and teenagers with crowded, crooked, or protruding teeth",
      "Patients with bite issues (overbite, underbite, crossbite)",
      "Anyone who wants a straighter smile with a discreet treatment option",
    ],
    whatToExpect: [
      { step: 1, title: "Orthodontic Assessment", description: "We examine your teeth, take X-rays and impressions, and discuss the best treatment options for your case." },
      { step: 2, title: "Treatment Plan", description: "We present your personalised plan, including expected timeline, costs, and what to expect during treatment." },
      { step: 3, title: "Active Treatment", description: "Whether using aligners or braces, we monitor your progress with regular appointments every 4–8 weeks." },
      { step: 4, title: "Retention", description: "Once treatment is complete, retainers keep your teeth in their new position. We provide fixed and removable options." },
    ],
    benefits: [
      { title: "Discreet Options Available", description: "Clear aligners are virtually invisible, so most people will not notice you are having treatment." },
      { title: "Improved Oral Health", description: "Straight teeth are easier to clean, reducing the risk of cavities and gum disease." },
      { title: "Boosted Confidence", description: "A straighter smile can have a significant positive impact on your self-esteem." },
      { title: "Comfortable Modern Treatment", description: "Today's orthodontic appliances are more comfortable and efficient than ever before." },
    ],
    costGuide: "From £1,995 (clear aligners) / From £2,495 (fixed braces)",
    faqs: [
      { question: "Am I too old for braces?", answer: "Absolutely not. There is no upper age limit for orthodontic treatment. We treat many adult patients who want to improve their smile." },
      { question: "How long does orthodontic treatment take?", answer: "Treatment time varies depending on the complexity of the case. Most treatments take between 6 and 18 months." },
      { question: "Are clear aligners as effective as braces?", answer: "For many cases, yes. Clear aligners can treat a wide range of orthodontic issues. For more complex cases, fixed braces may be more effective. We will advise on the best option for you." },
      { question: "Do braces hurt?", answer: "You may experience some discomfort when braces are first fitted or adjusted, but this is usually mild and temporary. Over-the-counter pain relief is usually sufficient." },
      { question: "Can I eat normally with braces?", answer: "With fixed braces, you should avoid very hard or sticky foods. With clear aligners, you remove them to eat, so there are no dietary restrictions." },
    ],
    relatedSlugs: ["cosmetic-dentistry", "teeth-whitening", "general-dentistry"],
  },
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    shortDescription: "Comprehensive routine dental care including check-ups, fillings, and hygiene.",
    heroDescription: "Comprehensive general dental care in Gloucester — check-ups, cleanings, fillings, and preventive treatments.",
    icon: "Shield",
    category: "general",
    metaTitle: "General Dentistry in Gloucester | Roseville House Dental Practice",
    metaDescription: "Comprehensive general dentistry in Gloucester. Check-ups, cleanings, fillings, and preventive care at Roseville House Dental Practice.",
    whatIsIt: [
      "General dentistry covers the essential treatments that keep your teeth and gums healthy. This includes regular check-ups, professional cleanings, fillings, crowns, and preventive care.",
      "At Roseville House, we believe prevention is always better than cure. Our general dental services are designed to catch problems early, keep your mouth healthy, and help you maintain your natural teeth for life.",
      "Whether you need a routine check-up or a filling, you will receive the same high standard of care from our experienced team.",
    ],
    whoIsItFor: [
      "Everyone — regular dental check-ups are recommended for all ages",
      "Patients experiencing tooth pain, sensitivity, or bleeding gums",
      "Anyone who wants to maintain their oral health and prevent future problems",
    ],
    whatToExpect: [
      { step: 1, title: "Check-Up", description: "A thorough examination of your teeth, gums, and mouth. We may take X-rays to check for hidden issues." },
      { step: 2, title: "Diagnosis", description: "We discuss any findings with you in plain language, explaining your options clearly." },
      { step: 3, title: "Treatment", description: "If treatment is needed, we carry it out gently and efficiently, keeping you comfortable throughout." },
      { step: 4, title: "Prevention Plan", description: "We provide personalised advice on brushing, flossing, diet, and schedule your next visit." },
    ],
    benefits: [
      { title: "Early Detection", description: "Regular check-ups catch problems early when they are easier and less costly to treat." },
      { title: "Preventive Approach", description: "We focus on preventing problems before they start, saving you time, discomfort, and expense." },
      { title: "Experienced Team", description: "Over 40 years of caring for the Gloucester community with gentle, thorough dentistry." },
      { title: "Named Dentist", description: "See the same dentist at every visit for consistent, personalised care." },
    ],
    costGuide: "From £55 (check-up) / From £85 (scale & polish)",
    faqs: [
      { question: "How often should I visit the dentist?", answer: "We recommend a check-up every 6 to 12 months, depending on your individual needs. Your dentist will advise on the right frequency for you." },
      { question: "What happens during a check-up?", answer: "We examine your teeth, gums, and soft tissues. We may take X-rays if needed. We check for signs of decay, gum disease, and oral cancer. The whole appointment usually takes about 20 minutes." },
      { question: "Do you offer NHS and private dentistry?", answer: "We offer both NHS and private dental care. We will always explain your options and any cost differences before proceeding with treatment." },
      { question: "What if I have not been to the dentist in years?", answer: "You are very welcome. We see many patients who have not visited a dentist for a long time. We will never judge — we are here to help you get back on track with your oral health." },
      { question: "Do you offer payment plans?", answer: "Yes. We are a Denplan provider, offering monthly payment plans that spread the cost of your routine dental care. Ask our reception team for details." },
    ],
    relatedSlugs: ["childrens-dentistry", "root-canal", "cosmetic-dentistry"],
  },
  {
    slug: "childrens-dentistry",
    name: "Children's Dentistry",
    shortDescription: "Gentle, friendly dental care designed to give your child a positive start.",
    heroDescription: "Gentle, friendly children's dental care in Gloucester — building healthy habits from the start.",
    icon: "Baby",
    category: "children",
    metaTitle: "Children's Dentistry in Gloucester | Roseville House Dental Practice",
    metaDescription: "Friendly children's dentistry in Gloucester. Gentle dental care for kids at Roseville House Dental Practice. Book your child's appointment.",
    whatIsIt: [
      "Children's dentistry focuses on the dental care of infants, children, and teenagers. We create a positive, friendly environment so your child feels comfortable and builds a healthy relationship with dental care from an early age.",
      "Our team is experienced in treating children of all ages and understands how to make visits fun, relaxed, and fear-free.",
      "From first teeth check-ups to fissure sealants and fluoride treatments, we provide comprehensive preventive and restorative care for young patients.",
    ],
    whoIsItFor: [
      "Children from their first tooth (around 6 months) through to their teenage years",
      "Parents who want to establish good dental habits early",
      "Children who may be nervous about visiting the dentist",
    ],
    whatToExpect: [
      { step: 1, title: "Welcome Visit", description: "A relaxed first visit to meet the team, explore the practice, and get comfortable in the dental chair." },
      { step: 2, title: "Gentle Examination", description: "We check your child's teeth and gums, looking at development and any early signs of concern." },
      { step: 3, title: "Preventive Care", description: "Fluoride varnish, fissure sealants, and dietary advice to protect their growing teeth." },
      { step: 4, title: "Ongoing Care", description: "Regular visits to monitor development and maintain healthy teeth and gums as they grow." },
    ],
    benefits: [
      { title: "Child-Friendly Approach", description: "We make every visit positive and fun, building trust and confidence." },
      { title: "Early Prevention", description: "Catching issues early means simpler, less invasive treatment." },
      { title: "Education", description: "We teach children about brushing, diet, and looking after their teeth in a way they can understand." },
      { title: "Family Practice", description: "Your whole family can be seen at the same practice, making appointments convenient." },
    ],
    costGuide: "NHS: Free for children under 18 / Private: From £35",
    faqs: [
      { question: "When should my child first visit the dentist?", answer: "We recommend bringing your child for their first visit when their first teeth appear, usually around 6 months of age. Early visits help your child get used to the dental environment." },
      { question: "Are dental treatments free for children?", answer: "NHS dental treatment is free for children under 18, and for those under 19 in full-time education. We also offer private options if preferred." },
      { question: "What if my child is scared of the dentist?", answer: "Our team is experienced with nervous young patients. We take things at your child's pace, use simple language, and make visits as fun and relaxed as possible." },
      { question: "What are fissure sealants?", answer: "Fissure sealants are thin protective coatings applied to the biting surfaces of back teeth. They seal the grooves where bacteria can collect, significantly reducing the risk of decay." },
      { question: "How can I prepare my child for their dental visit?", answer: "Keep things positive and simple. Avoid using words like 'pain' or 'needle'. Let them know the dentist is a friendly person who helps keep their teeth healthy and strong." },
    ],
    relatedSlugs: ["general-dentistry", "orthodontics", "emergency-dentistry"],
  },
  {
    slug: "emergency-dentistry",
    name: "Emergency Dentistry",
    shortDescription: "Urgent dental care when you need it most — same-day appointments available.",
    heroDescription: "Emergency dental care in Gloucester — prompt treatment when you need it most.",
    icon: "AlertCircle",
    category: "emergency",
    metaTitle: "Emergency Dentist in Gloucester | Roseville House Dental Practice",
    metaDescription: "Emergency dentist in Gloucester. Same-day urgent dental care at Roseville House Dental Practice. Call 01452 371481 for immediate help.",
    whatIsIt: [
      "Dental emergencies can happen at any time. Whether you are in severe pain, have broken a tooth, or suffered a dental injury, our team is here to provide prompt, effective treatment.",
      "At Roseville House, we keep emergency appointment slots available so we can see urgent cases as quickly as possible — often on the same day.",
      "If you are experiencing a dental emergency outside of our opening hours, please contact the 247 Dentist service for out-of-hours care.",
    ],
    whoIsItFor: [
      "Anyone experiencing severe toothache or dental pain",
      "Patients with a broken, cracked, or knocked-out tooth",
      "Those with a dental abscess, swelling, or bleeding that will not stop",
    ],
    whatToExpect: [
      { step: 1, title: "Call Us", description: "Phone 01452 371481 and let our team know you have an emergency. We will arrange to see you as soon as possible." },
      { step: 2, title: "Assessment", description: "We carry out a thorough assessment to diagnose the problem and determine the best course of action." },
      { step: 3, title: "Immediate Treatment", description: "We provide the treatment needed to relieve your pain and stabilise the situation." },
      { step: 4, title: "Follow-Up", description: "We arrange any follow-up appointments needed to complete your treatment and restore your dental health." },
    ],
    benefits: [
      { title: "Same-Day Appointments", description: "We reserve emergency slots every day so we can see you promptly." },
      { title: "Pain Relief Priority", description: "Our first priority is always to get you out of pain." },
      { title: "Experienced Team", description: "Our dentists are experienced in handling all types of dental emergencies." },
      { title: "Out-of-Hours Support", description: "We provide clear guidance for emergencies outside of our opening hours." },
    ],
    costGuide: "From £55 (emergency consultation)",
    faqs: [
      { question: "What counts as a dental emergency?", answer: "Severe pain, a knocked-out or broken tooth, uncontrollable bleeding, significant swelling, or a dental abscess all qualify as emergencies. If you are unsure, call us and we will advise." },
      { question: "Can I be seen the same day?", answer: "We do our best to see all emergency patients on the same day. Call us as early as possible for the best availability." },
      { question: "What should I do if a tooth is knocked out?", answer: "Handle the tooth by the crown (not the root). If clean, try to place it back in the socket. If that is not possible, store it in milk and come to us immediately. Time is critical — the sooner we see you, the better the chance of saving the tooth." },
      { question: "What do I do outside of opening hours?", answer: "For out-of-hours emergencies, contact the 247 Dentist service at the247dentist.com or call 0330 001 2179." },
      { question: "Do I need to be a registered patient?", answer: "While we prioritise our registered patients, we will always try to help anyone experiencing a genuine dental emergency." },
    ],
    relatedSlugs: ["general-dentistry", "root-canal", "childrens-dentistry"],
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment",
    shortDescription: "Save damaged teeth with gentle, modern root canal treatment.",
    heroDescription: "Comfortable, modern root canal treatment in Gloucester — saving teeth and relieving pain.",
    icon: "Heart",
    category: "restorative",
    metaTitle: "Root Canal Treatment in Gloucester | Roseville House Dental Practice",
    metaDescription: "Gentle root canal treatment in Gloucester. Save your natural tooth with expert care at Roseville House Dental Practice. Book today.",
    whatIsIt: [
      "Root canal treatment (also called endodontic treatment) is a procedure to save a tooth that has been badly damaged by decay or infection. It involves removing the infected pulp from inside the tooth, cleaning and shaping the root canals, and sealing the tooth.",
      "Modern root canal treatment is comfortable and efficient. With today's techniques and anaesthetics, the procedure is no more uncomfortable than having a filling.",
      "At Roseville House, we always aim to save your natural tooth wherever possible. Root canal treatment is one of the most effective ways to do this.",
    ],
    whoIsItFor: [
      "Patients with a deep cavity that has reached the tooth's nerve",
      "Anyone with a dental abscess or persistent toothache",
      "Those who want to save their natural tooth rather than have it extracted",
    ],
    whatToExpect: [
      { step: 1, title: "Diagnosis", description: "We take X-rays and assess the extent of infection to determine if root canal treatment is the right option." },
      { step: 2, title: "Treatment", description: "Under local anaesthetic, we carefully remove the infected tissue, clean the root canals, and shape them for sealing." },
      { step: 3, title: "Sealing", description: "The cleaned canals are filled with a biocompatible material and sealed to prevent reinfection." },
      { step: 4, title: "Restoration", description: "A crown or filling is placed on the tooth to protect it and restore its full function and appearance." },
    ],
    benefits: [
      { title: "Save Your Natural Tooth", description: "Root canal treatment allows you to keep your own tooth rather than replacing it." },
      { title: "Pain Relief", description: "The treatment eliminates the infection causing your pain." },
      { title: "Modern & Comfortable", description: "Today's techniques make root canal treatment no worse than having a filling." },
      { title: "High Success Rate", description: "Root canal treatment has a success rate of over 95% with proper restoration." },
    ],
    costGuide: "From £395",
    faqs: [
      { question: "Is root canal treatment painful?", answer: "With modern anaesthetics and techniques, root canal treatment is no more uncomfortable than having a filling. Most patients are surprised by how straightforward it is." },
      { question: "How long does root canal treatment take?", answer: "Most root canal treatments are completed in one or two appointments, each lasting about 60–90 minutes." },
      { question: "What happens if I do not have root canal treatment?", answer: "Without treatment, the infection will not clear up on its own. It can spread to surrounding teeth and bone, causing more pain and potentially leading to tooth loss." },
      { question: "Will my tooth look different after treatment?", answer: "We restore the tooth with a crown or filling that matches your natural teeth. In most cases, no one will be able to tell the difference." },
      { question: "How long does a root-canal-treated tooth last?", answer: "With a proper restoration (usually a crown) and good oral hygiene, a root-canal-treated tooth can last a lifetime." },
    ],
    relatedSlugs: ["general-dentistry", "emergency-dentistry", "dental-implants"],
  },
];

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}

export function getRelatedTreatments(slugs: string[]): Treatment[] {
  return treatments.filter((t) => slugs.includes(t.slug));
}
