export interface FeeItem {
  treatment: string;
  startingFrom: string;
  notes?: string;
}

export interface FeeCategory {
  category: string;
  items: FeeItem[];
}

export const nhsBands = [
  { band: "Band 1", price: "£26.80", description: "Check-up, diagnosis, and preventive care (e.g. X-rays, scale and polish if needed)" },
  { band: "Band 2", price: "£73.50", description: "Everything in Band 1 plus further treatment (e.g. fillings, extractions, root canal treatment)" },
  { band: "Band 3", price: "£319.10", description: "Everything in Bands 1 and 2 plus crowns, dentures, and bridges" },
];

export const privateFees: FeeCategory[] = [
  {
    category: "Consultations & Check-Ups",
    items: [
      { treatment: "New Patient Consultation", startingFrom: "£55", notes: "Includes examination and treatment plan" },
      { treatment: "Routine Check-Up", startingFrom: "£55" },
      { treatment: "Emergency Consultation", startingFrom: "£55" },
      { treatment: "X-Ray (per film)", startingFrom: "£15" },
    ],
  },
  {
    category: "Preventive Care",
    items: [
      { treatment: "Scale & Polish", startingFrom: "£85" },
      { treatment: "Hygienist Appointment", startingFrom: "£75", notes: "30-minute appointment" },
      { treatment: "Fluoride Treatment", startingFrom: "£25" },
      { treatment: "Fissure Sealant (per tooth)", startingFrom: "£35" },
    ],
  },
  {
    category: "Restorative",
    items: [
      { treatment: "White Filling (composite)", startingFrom: "£95", notes: "Price varies by size" },
      { treatment: "Porcelain Crown", startingFrom: "£495" },
      { treatment: "Porcelain Veneer", startingFrom: "£595" },
      { treatment: "Root Canal Treatment", startingFrom: "£395", notes: "Varies by tooth complexity" },
      { treatment: "Dental Bridge (per unit)", startingFrom: "£495" },
    ],
  },
  {
    category: "Cosmetic",
    items: [
      { treatment: "Teeth Whitening (home kit)", startingFrom: "£295", notes: "Includes custom trays and gel" },
      { treatment: "Composite Bonding (per tooth)", startingFrom: "£195" },
      { treatment: "Smile Makeover", startingFrom: "£1,500", notes: "Tailored to individual needs" },
    ],
  },
  {
    category: "Orthodontics",
    items: [
      { treatment: "Clear Aligners", startingFrom: "£1,995" },
      { treatment: "Fixed Braces", startingFrom: "£2,495" },
      { treatment: "Retainers", startingFrom: "£195", notes: "Per arch" },
    ],
  },
  {
    category: "Implants",
    items: [
      { treatment: "Single Dental Implant", startingFrom: "£2,500", notes: "Includes implant, abutment, and crown" },
      { treatment: "Implant Consultation", startingFrom: "£55", notes: "Includes assessment and planning" },
    ],
  },
];

export const denplanInfo = {
  monthlyFrom: "£14.50",
  monthlyTo: "£45.00",
  includes: [
    "Two dental check-ups per year",
    "Two hygienist appointments per year",
    "Dental X-rays as needed",
    "Worldwide dental injury and emergency cover",
    "10% discount on all additional treatments",
  ],
};
