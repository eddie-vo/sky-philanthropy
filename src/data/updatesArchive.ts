import type { UpdatePost } from '../types/updates';

/**
 * Aggregated updates from skyphilanthropy.org so the /updates page is rich and
 * informative immediately—and ready to be imported into Sanity via scripts/seed-sanity.mjs.
 */
export const UPDATES_ARCHIVE: UpdatePost[] = [
  {
    id: 'archive-boston-ukrainian-festival',
    slug: 'boston-annual-ukrainian-festival-unites-greater-boston',
    title: 'Boston Annual Ukrainian Festival Unites Thousands for Humanitarian Relief',
    publishedAt: '2023-09-18T12:00:00Z',
    category: 'Community & Festival',
    location: 'Boston, MA',
    featured: true,
    summary:
      'Over seven hours of live music, traditional Ukrainian folk dance, and community solidarity raised vital support for frontline humanitarian aid, backed by 18 civic and local sponsors.',
    coverImage: {
      url: '/images/gallery-5.png',
      alt: 'Traditional Ukrainian folk dance ensemble performing on the Boston Ukrainian Festival stage',
      caption: 'Traditional Ukrainian folk dancers performing live on the main festival stage',
    },
    photos: [
      {
        url: '/images/gallery-5.png',
        alt: 'Traditional Ukrainian folk dance ensemble performing live',
        caption: 'Traditional Ukrainian folk dance ensemble performing live on the main festival stage',
      },
      {
        url: '/images/gallery-4.png',
        alt: 'Community members holding the Ukrainian flag at the festival',
        caption: 'Families and supporters celebrating Ukrainian heritage in Greater Boston',
      },
      {
        url: '/images/gallery-3.png',
        alt: 'Volunteers at the Stand With Ukraine table with sunflowers',
        caption: 'Sky Philanthropy volunteers welcoming visitors and coordinating relief donations',
      },
      {
        url: '/images/letter-1.png',
        alt: 'Young performers singing on stage during the benefit concert',
        caption: 'Youth choir performing during the festival cultural program',
      },
      {
        url: '/images/festival-poster.jpg',
        alt: 'Boston Annual Ukrainian Festival main stage broadcast setup',
        caption: 'Main stage broadcast recorded with Brightcove and WCVB 5 ABC media support',
      },
    ],
    paragraphs: [
      'The Boston Annual Ukrainian Festival brought together thousands of Greater Boston residents, performers, civic leaders, and local businesses in a full-day celebration of Ukrainian culture and humanitarian solidarity.',
      'Featuring more than seven hours of live programming—from classical vocals and youth ensembles to traditional folk dance—the festival was broadcast with support from Brightcove and media partner WCVB 5 ABC, alongside 18 generous civic and community sponsors including Mass Cultural Council, Boston University, Fidelity Charitable, and The Village Bank.',
      'Through our participation in the Mass Cultural Council Card to Culture program, EBT, WIC, and ConnectorCare cardholders received free admission so every family could participate without financial barriers. Every dollar raised goes directly toward Sky Philanthropy’s humanitarian relief efforts in Ukraine.',
    ],
    source: 'archive',
  },
  {
    id: 'archive-cargo-truck-delivery',
    slug: 'frontline-cargo-truck-procured-and-delivered-to-ukraine',
    title: 'Cargo Truck Procured & Delivered for Humanitarian Logistics in Ukraine',
    publishedAt: '2023-08-10T12:00:00Z',
    category: 'Vehicles & Equipment',
    location: 'Ukraine',
    featured: false,
    summary:
      'Donor contributions funded the purchase and delivery of a heavy-duty Volvo cargo truck to move medical supplies, food, and emergency equipment directly into hard-to-reach regions.',
    coverImage: {
      url: '/images/gallery-1.png',
      alt: 'Volunteers standing in front of a newly procured Volvo cargo truck for Ukraine',
      caption: 'Volvo humanitarian transport truck ready for aid logistics in Ukraine',
    },
    photos: [
      {
        url: '/images/gallery-1.png',
        alt: 'Volunteers standing in front of a newly procured Volvo cargo truck for Ukraine',
        caption: 'Heavy-duty cargo truck procured and delivered to expand frontline aid transport',
      },
    ],
    paragraphs: [
      'Reliable transport is one of the most urgent bottlenecks in crisis relief. With generous backing from our donors, Sky Philanthropy procured and delivered a heavy-duty Volvo cargo truck directly in Ukraine.',
      'Purchasing vehicles and field equipment locally and regionally allows our partner networks to move tons of medical kits, hygiene supplies, and emergency equipment quickly to hospitals and displaced communities without costly shipping delays.',
    ],
    source: 'archive',
  },
  {
    id: 'archive-kyiv-children-generator',
    slug: 'emergency-generator-delivered-to-kyiv-childrens-rehabilitation-center',
    title: 'Emergency Generator & Supplies Delivered to Kyiv Children’s Rehabilitation Center',
    publishedAt: '2023-07-14T12:00:00Z',
    category: "Children's Relief",
    location: 'Kyiv, Ukraine',
    featured: false,
    summary:
      'To protect vulnerable children during power outages, Sky Philanthropy delivered a gasoline generator, fuel canister, and essential supplies to the Kyiv Center for Social-Psychological Rehabilitation of Children.',
    coverImage: {
      url: '/images/gallery-2.png',
      alt: 'Delivery of a Rolwal gasoline generator outside the Kyiv Center for Social-Psychological Rehabilitation of Children',
      caption: 'Handing over an emergency generator and fuel supplies outside the Kyiv Children’s Center',
    },
    photos: [
      {
        url: '/images/gallery-2.png',
        alt: 'Delivery of a gasoline generator outside the Kyiv Children’s Rehabilitation Center',
        caption: 'Emergency generator and supplies delivered directly to center leadership in Kyiv',
      },
      {
        url: '/images/letter-2.png',
        alt: 'Official letter of gratitude from the Kyiv Center for Social-Psychological Rehabilitation of Children',
        caption: 'Official letter of appreciation from the Kyiv Children’s Rehabilitation Center',
      },
    ],
    paragraphs: [
      'When grid disruptions threatened heat, lighting, and daily care for children recovering from the trauma of war, Sky Philanthropy coordinated the rapid purchase and delivery of a backup gasoline generator and fuel supplies to the Kyiv Center for Social-Psychological Rehabilitation of Children.',
      'This delivery is part of our ongoing children’s relief initiative, which has already reached more than 25,000 children across Ukraine with critical essentials, rehabilitation support, and emergency care.',
    ],
    source: 'archive',
  },
  {
    id: 'archive-lviv-emergency-medical',
    slug: 'lviv-emergency-medical-center-acknowledges-humanitarian-aid',
    title: 'Lviv Regional Center for Emergency Medical Care Confirms Receipt of Aid',
    publishedAt: '2023-06-28T12:00:00Z',
    category: 'Medical Aid',
    location: 'Lviv, Ukraine',
    featured: false,
    summary:
      'Official acknowledgment from the Lviv Regional Center for Emergency Medical Care and Disaster Medicine confirming direct delivery of life-saving medical and humanitarian supplies.',
    coverImage: {
      url: '/images/letter-4.png',
      alt: 'Official thank-you letter from Lviv Regional Center for Emergency Medical Care and Disaster Medicine',
      caption: 'Signed official acknowledgment from the Lviv Regional Center for Emergency Medical Care',
    },
    photos: [
      {
        url: '/images/letter-4.png',
        alt: 'Official thank-you letter from Lviv Regional Center for Emergency Medical Care and Disaster Medicine',
        caption: 'Official letter confirming receipt of emergency medical supplies in Lviv',
      },
      {
        url: '/images/hero-volunteers.jpg',
        alt: 'Sky Philanthropy volunteers sorting and packing boxes of medical and humanitarian aid',
        caption: 'Greater Boston volunteers sorting and packing medical supplies prior to shipment',
      },
    ],
    paragraphs: [
      'Direct accountability is at the heart of Sky Philanthropy. We are honored to share official confirmation from the Lviv Regional Center for Emergency Medical Care and Disaster Medicine acknowledging the arrival of emergency medical supplies coordinated by our volunteers.',
      'To date, our volunteer network has packed and shipped more than 60,000 pounds of medical and humanitarian aid directly to Ukrainian hospitals, clinics, and emergency responders.',
    ],
    source: 'archive',
  },
  {
    id: 'archive-rozvytok-hromady-foundation',
    slug: 'verified-aid-partnership-rozvytok-hromady-foundation',
    title: 'Verified Humanitarian Aid Distribution with Rozvytok Hromady Foundation',
    publishedAt: '2023-06-15T12:00:00Z',
    category: 'Gratitude & Proof',
    location: 'Ukraine',
    featured: false,
    summary:
      'Partnering with the Rozvytok Hromady Charitable Foundation to ensure every shipment of donated supplies reaches verified families and community centers on the ground.',
    coverImage: {
      url: '/images/letter-5.png',
      alt: 'Official letter on Rozvytok Hromady Charitable Foundation letterhead',
      caption: 'Official letter of gratitude from Rozvytok Hromady Charitable Foundation',
    },
    photos: [
      {
        url: '/images/letter-5.png',
        alt: 'Official letter on Rozvytok Hromady Charitable Foundation letterhead',
        caption: 'Signed verification letter from Rozvytok Hromady Charitable Foundation',
      },
    ],
    paragraphs: [
      'Working hand-in-hand with trusted Ukrainian charitable foundations like Rozvytok Hromady enables Sky Philanthropy to verify last-mile distribution and respond rapidly to shifting community needs.',
      'We publish these official partner letters so every supporter—from individual monthly donors to corporate sponsors—can see tangible proof of where their generosity goes.',
    ],
    source: 'archive',
  },
  {
    id: 'archive-volunteer-milestone',
    slug: 'grassroots-volunteers-surpass-100000-hours-of-service',
    title: 'Grassroots Volunteers Surpass 100,000 Hours & 60,000 lbs of Aid Shipped',
    publishedAt: '2023-06-01T12:00:00Z',
    category: 'Field Delivery',
    location: 'Newton & Greater Boston, MA',
    featured: false,
    summary:
      'From sorting baby supplies and medical kits in Massachusetts to coordinating frontline deliveries in Ukraine, our all-volunteer community has reached a historic milestone.',
    coverImage: {
      url: '/images/hero-volunteers.jpg',
      alt: 'Sky Philanthropy volunteers standing behind stacked boxes of humanitarian aid',
      caption: 'Volunteers across Greater Boston packing thousands of pounds of humanitarian supplies',
    },
    photos: [
      {
        url: '/images/hero-volunteers.jpg',
        alt: 'Sky Philanthropy volunteers standing behind stacked boxes of humanitarian aid',
        caption: 'Greater Boston volunteer team preparing a major humanitarian shipment',
      },
      {
        url: '/images/letter-3.png',
        alt: 'Thank-you letter signed by frontline volunteer Vlada Solntseva',
        caption: 'Appreciation letter from frontline partner volunteer Vlada Solntseva',
      },
    ],
    paragraphs: [
      'Since 2014, co-founders Natasha Sky and Olga Lisovska have mobilized a remarkable grassroots community across Massachusetts. Following Russia’s full-scale invasion of Ukraine, hundreds of volunteers stepped forward to sort, inventory, pack, and ship emergency supplies week after week.',
      'Together, we have surpassed 100,000 volunteer hours, shipped over 60,000 pounds of medical and humanitarian aid, and reached more than 25,000 children in need. Thank you to every volunteer, donor, and partner who makes this work possible.',
    ],
    source: 'archive',
  },
];
