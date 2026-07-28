export interface Service {
  slug: string;
  name: string;
}

export interface MenuCategory {
  slug: string;
  name: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  eventDate: string;
  guests: number;
  venue: string;
  budget: string;
  eventType: string;
}
