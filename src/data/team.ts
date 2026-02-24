export interface TeamMember {
  name: string;
  role: string;
  gdcNumber?: string;
  bio: string;
  specialisms?: string[];
  isPlaceholder: boolean;
}

export const dentists: TeamMember[] = [
  {
    name: "Dr Mahesh Patel",
    role: "Principal Dentist",
    gdcNumber: "XXXXX",
    bio: "Dr Patel has been the principal dentist at Roseville House for over 20 years. He is passionate about providing high-quality dental care in a relaxed and friendly environment. With extensive experience across all areas of general and cosmetic dentistry, Dr Patel is known for his gentle approach and commitment to patient comfort. He has a particular interest in dental implants and cosmetic transformations.",
    specialisms: ["Dental Implants", "Cosmetic Dentistry", "General Dentistry"],
    isPlaceholder: false,
  },
  {
    name: "Dr Sarah Thompson",
    role: "Associate Dentist",
    gdcNumber: "XXXXX",
    bio: "Dr Thompson joined Roseville House in 2019 and has quickly become a valued member of the team. She graduated from the University of Bristol and has a keen interest in orthodontics and preventive dentistry. Patients appreciate her calm, reassuring manner and her ability to explain treatments clearly.",
    specialisms: ["Orthodontics", "Preventive Dentistry", "Children's Dentistry"],
    isPlaceholder: true,
  },
  {
    name: "Dr James Mitchell",
    role: "Associate Dentist",
    gdcNumber: "XXXXX",
    bio: "Dr Mitchell brings over 15 years of experience to the practice, with a particular focus on restorative dentistry and endodontics. He is committed to providing the highest standard of care and takes the time to ensure every patient is comfortable and well-informed about their treatment options.",
    specialisms: ["Restorative Dentistry", "Endodontics", "Root Canal Treatment"],
    isPlaceholder: true,
  },
];

export const supportStaff: TeamMember[] = [
  {
    name: "Karen Hughes",
    role: "Practice Manager",
    bio: "Karen oversees the day-to-day running of the practice and ensures every patient receives an outstanding experience from the moment they walk through the door.",
    isPlaceholder: true,
  },
  {
    name: "Lisa Gardener",
    role: "Dental Hygienist",
    gdcNumber: "XXXXX",
    bio: "Lisa provides professional hygiene treatments and works closely with our dentists to help patients maintain excellent oral health between visits.",
    isPlaceholder: true,
  },
  {
    name: "Reception Team",
    role: "Front of House",
    bio: "Our friendly reception team is your first point of contact. They are here to help with appointments, answer queries, and ensure your visit runs smoothly.",
    isPlaceholder: true,
  },
];
