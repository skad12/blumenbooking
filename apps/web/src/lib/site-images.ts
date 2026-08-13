/** Curated hospitality / apartment imagery (Unsplash). */

export const SITE_IMAGES = {
  hero: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2400&q=80",
  lobby: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
  bedroom: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
  kitchen: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  exterior: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
  pool: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80",
  city: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=80",
  checkin: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
  lounge: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80",
  terrace: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
} as const;

export const FEATURED_STAYS = [
  {
    id: "stay_harbor",
    propertyId: "prop_harbor",
    name: "Harbor View Suite",
    location: "Lagos Island",
    rate: "From $145 / night",
    stayType: "Short stay",
    image: SITE_IMAGES.bedroom,
  },
  {
    id: "stay_cedar",
    propertyId: "prop_cedar",
    name: "Cedar Court Apartment",
    location: "Abuja",
    rate: "From $980 / week",
    stayType: "Extended",
    image: SITE_IMAGES.kitchen,
  },
  {
    id: "stay_skyline",
    propertyId: "prop_skyline",
    name: "Skyline Annex Loft",
    location: "Port Harcourt",
    rate: "From $98 / night",
    stayType: "Corporate",
    image: SITE_IMAGES.lounge,
  },
  {
    id: "stay_palm",
    propertyId: "prop_palm",
    name: "Palm Grove Residence",
    location: "Ibadan",
    rate: "From $2,400 / month",
    stayType: "Long stay",
    image: SITE_IMAGES.terrace,
  },
] as const;

export const STAY_TYPE_IMAGES = [
  {
    title: "Short stay",
    body: "Nightly rates, rapid turnovers, and front-desk check-in for leisure and business travelers.",
    image: SITE_IMAGES.checkin,
  },
  {
    title: "Extended stay",
    body: "Weekly and monthly pricing, flexible housekeeping, and pro-rata billing for relocators.",
    image: SITE_IMAGES.pool,
  },
  {
    title: "Corporate housing",
    body: "Multi-unit company bookings, invoices on cycle, and portfolio reporting for HR travel.",
    image: SITE_IMAGES.city,
  },
] as const;

export const HOW_IT_WORKS_IMAGES = [
  SITE_IMAGES.exterior,
  SITE_IMAGES.checkin,
  SITE_IMAGES.lobby,
] as const;
