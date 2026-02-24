export default function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': 'https://www.rosevilledental.co.uk/#dentist',
    name: 'Roseville House Dental Practice',
    url: 'https://www.rosevilledental.co.uk',
    telephone: '01452 371481',
    email: 'info@rosevilledental.co.uk',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hucclecote Road',
      addressLocality: 'Hucclecote',
      addressRegion: 'Gloucester',
      postalCode: 'GL3 3TL',
      addressCountry: 'GB',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.8462,
      longitude: -2.1928,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '17:30',
      },
    ],
    priceRange: '££',
    image: 'https://www.rosevilledental.co.uk/images/practice.jpg',
    description:
      'A friendly, family dental practice in Hucclecote, Gloucester providing exceptional dental care for over 40 years. NHS and private dentistry, cosmetic treatments, dental implants, and emergency care.',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
      bestRating: '5',
    },
    medicalSpecialty: 'Dentistry',
    availableService: [
      { '@type': 'MedicalProcedure', name: 'Teeth Whitening', url: 'https://www.rosevilledental.co.uk/treatments/teeth-whitening' },
      { '@type': 'MedicalProcedure', name: 'Dental Implants', url: 'https://www.rosevilledental.co.uk/treatments/dental-implants' },
      { '@type': 'MedicalProcedure', name: 'Cosmetic Dentistry', url: 'https://www.rosevilledental.co.uk/treatments/cosmetic-dentistry' },
      { '@type': 'MedicalProcedure', name: 'Orthodontics', url: 'https://www.rosevilledental.co.uk/treatments/orthodontics' },
      { '@type': 'MedicalProcedure', name: 'General Dentistry', url: 'https://www.rosevilledental.co.uk/treatments/general-dentistry' },
      { '@type': 'MedicalProcedure', name: "Children's Dentistry", url: 'https://www.rosevilledental.co.uk/treatments/childrens-dentistry' },
      { '@type': 'MedicalProcedure', name: 'Emergency Dentistry', url: 'https://www.rosevilledental.co.uk/treatments/emergency-dentistry' },
      { '@type': 'MedicalProcedure', name: 'Root Canal Treatment', url: 'https://www.rosevilledental.co.uk/treatments/root-canal' },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
