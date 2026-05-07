export interface Property {
  id: string;
  title: string;
  location: string;
  city: string;
  price: number;
  priceLabel: string;
  beds: number;
  baths: number;
  sqft: number;
  type: 'Villa' | 'Penthouse' | 'Estate' | 'Mansion' | 'Condo';
  status: 'For Sale' | 'For Rent' | 'Sold' | 'New';
  image: string;
  images: string[];
  featured: boolean;
  description: string;
  amenities: string[];
  agent: Agent;
  yearBuilt: number;
  garage: number;
  pool: boolean;
  garden: boolean;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
  listings: number;
  sales: number;
  experience: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
  property: string;
}

export interface FilterState {
  type: string;
  status: string;
  minPrice: number;
  maxPrice: number;
  beds: number;
  location: string;
}
