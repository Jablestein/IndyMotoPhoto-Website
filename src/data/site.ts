export const site = {
  name: 'IndyMotoPhoto',
  email: 'justin@indymotophoto.com',
  phone: '317-560-6397',
  phoneHref: 'tel:+13175606397',
  instagram: 'https://www.instagram.com/indymotophoto',
  facebook: 'https://www.facebook.com/indymotophoto',
  sisterSite: 'https://www.justinsicking.com',
};

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('IndyMotoPhoto booking inquiry')}`;

/** Shown on the home page and used as the choices in the booking form. */
export const services = [
  {
    id: 'vehicle-portraits',
    name: 'Vehicle portraits',
    text: 'Detailed, artistic portraits of your car, truck, motorcycle, boat or plane, on location or lit in the dark.',
    photo: 'porsche-light-painting-rear',
  },
  {
    id: 'race-coverage',
    name: 'Race and track coverage',
    text: 'Fast-paced action from a race weekend, or of your own laps on track.',
    photo: 'indycar-road-course-green',
  },
  {
    id: 'driver-team-content',
    name: 'Driver and team content',
    text: 'Photos drivers and teams can use to promote themselves to fans.',
    photo: 'driver-on-pit-lane',
  },
  {
    id: 'automotive-events',
    name: 'Automotive events',
    text: 'Coverage of car shows, meets and club gatherings, from the details to the crowd.',
    photo: 'porsche-911-crosswalk',
  },
];
