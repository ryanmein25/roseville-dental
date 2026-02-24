export interface Review {
  name: string;
  date: string;
  rating: number;
  text: string;
  source: "Google";
}

export const reviews: Review[] = [
  {
    name: "Sarah M.",
    date: "January 2026",
    rating: 5,
    text: "I have been a patient at Roseville House for over 10 years and have always received excellent care. Dr Patel is incredibly thorough and always explains everything clearly. The whole team is friendly and welcoming. Would not go anywhere else.",
    source: "Google",
  },
  {
    name: "David R.",
    date: "December 2025",
    rating: 5,
    text: "Had dental implants done here and the results are amazing. The whole process was explained clearly from start to finish. Dr Patel made me feel completely at ease throughout. Cannot recommend highly enough.",
    source: "Google",
  },
  {
    name: "Emma L.",
    date: "November 2025",
    rating: 5,
    text: "Took my daughter for her first dental appointment and the team were absolutely wonderful with her. They made her feel so comfortable and even gave her a sticker! She actually wants to go back. Thank you Roseville House!",
    source: "Google",
  },
  {
    name: "Mark T.",
    date: "October 2025",
    rating: 5,
    text: "Brilliant practice. I was terrified of the dentist but the team at Roseville House have completely changed my experience. They are so patient and understanding. Five stars is not enough.",
    source: "Google",
  },
  {
    name: "Julie W.",
    date: "October 2025",
    rating: 5,
    text: "Had my teeth whitened here and the results exceeded my expectations. The custom trays were comfortable and the team gave brilliant aftercare advice. My smile has never looked better!",
    source: "Google",
  },
  {
    name: "Robert H.",
    date: "September 2025",
    rating: 5,
    text: "I have been coming here for years. The consistency of care is what sets them apart — you always see the same dentist who knows your history. That is rare these days. Excellent practice.",
    source: "Google",
  },
  {
    name: "Claire P.",
    date: "September 2025",
    rating: 5,
    text: "Needed emergency treatment for a broken tooth and they fit me in the same day. Could not have been more helpful. The repair looks perfect and I was in no pain throughout. Truly grateful.",
    source: "Google",
  },
  {
    name: "Tom B.",
    date: "August 2025",
    rating: 5,
    text: "Fantastic practice. From the welcoming reception to the skilled dental work, everything about Roseville House is top class. Been a patient for 15 years and the standard has never dropped.",
    source: "Google",
  },
  {
    name: "Angela K.",
    date: "August 2025",
    rating: 4,
    text: "Very good dental practice with a professional and caring team. The only reason for not giving 5 stars is the waiting times can occasionally be a bit long, but the quality of care more than makes up for it.",
    source: "Google",
  },
  {
    name: "James D.",
    date: "July 2025",
    rating: 5,
    text: "Had a root canal treatment and was dreading it based on horror stories. In reality it was completely painless and the team were brilliant at keeping me calm. Modern dentistry at its best.",
    source: "Google",
  },
  {
    name: "Natasha F.",
    date: "July 2025",
    rating: 5,
    text: "Moved to the area recently and so glad I found Roseville House. Registered as a new patient and was seen quickly. Thorough check-up and the dentist took time to explain everything. Highly recommend.",
    source: "Google",
  },
  {
    name: "Paul S.",
    date: "June 2025",
    rating: 5,
    text: "The best dental practice in Gloucester by far. My whole family comes here — from my elderly mother to my young children. Everyone receives the same attentive, gentle care. Thank you all.",
    source: "Google",
  },
];

export const googleRating = {
  average: 4.9,
  total: 127,
};
