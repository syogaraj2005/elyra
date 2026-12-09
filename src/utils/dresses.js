import lehengaFront from '../assets/images/lehenga-3d.webp';
import lehengaSide from '../assets/images/lehenga-side-3d.webp';
import anarkaliFront from '../assets/images/anarkali-3d.webp';
import anarkaliSide from '../assets/images/anarkali-side-3d.webp';
import navyPeplumFront from '../assets/images/navy-peplum-3d.webp';
import navyPeplumSide from '../assets/images/navy-peplum-side-3d.webp';
import purpleGownFront from '../assets/images/purple-gown-3d.webp';
import purpleGownSide from '../assets/images/purple-gown-side-3d.webp';
import silverSuitFront from '../assets/images/silver-suit-3d.webp';
import silverSuitSide from '../assets/images/silver-suit-side-3d.webp';
import charcoalMaxiFront from '../assets/images/charcoal-maxi-3d.webp';
import charcoalMaxiSide from '../assets/images/charcoal-maxi-side-3d.webp';

export const DRESSES = [
  {
    id: 1,
    slug: 'peacock-teal-embroidered-lehenga',
    name: 'Peacock Teal Zari Embroidered Lehenga',
    category: 'Bridal & Festive Couture',
    price: 18500,
    rating: 4.9,
    reviewsCount: 128,
    x: -2.75,
    front: { src: lehengaFront, w: 584, h: 1022 },
    side: { src: lehengaSide, w: 447, h: 1270, restY: -0.22 },
    shortDescription:
      'Hand-pleated peacock-teal silk georgette lehenga paired with a silver-zari embroidered choli and scalloped organza dupatta.',
    details: {
      fabric: 'Pure Silk Georgette & Embroidered Net',
      craftsmanship: 'Silver zari, micro-sequin buttis & scalloped gota border',
      silhouette: 'Flared box-pleated A-line skirt with scoop-neck choli',
      occasion: 'Sangeet, Reception, Festive Celebrations',
      care: 'Dry clean only; store folded in breathable muslin',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
  },
  {
    id: 2,
    slug: 'petrol-teal-velvet-anarkali-gown',
    name: 'Petrol Teal Velvet-Lattice Anarkali Gown',
    category: 'Royal Evening Wear',
    price: 16900,
    rating: 4.8,
    reviewsCount: 94,
    x: -1.65,
    front: { src: anarkaliFront, w: 622, h: 1233 },
    side: { src: anarkaliSide, w: 441, h: 1278, restY: -0.14 },
    shortDescription:
      'Floor-length petrol-teal georgette Anarkali featuring radiating champagne-gold collar beadwork, beaded cuffs, and a mint-sage net dupatta.',
    details: {
      fabric: 'Flowing Georgette, Velvet Panel & Mint Net Dupatta',
      craftsmanship: 'Radiating antique-gold zardozi rays & diamond velvet lattice',
      silhouette: 'Full-sleeve flared kalidar Anarkali with draped sash',
      occasion: 'Evening Reception, Formal Dinners, Engagement',
      care: 'Professional dry clean only',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
  },
  {
    id: 3,
    slug: 'navy-sapphire-paisley-peplum-set',
    name: 'Sapphire Navy Paisley Peplum & Skirt Set',
    category: 'Contemporary Indo-Western',
    price: 14200,
    rating: 4.8,
    reviewsCount: 76,
    x: -0.55,
    front: { src: navyPeplumFront, w: 502, h: 1126 },
    side: { src: navyPeplumSide, w: 396, h: 1229, restY: -0.14 },
    shortDescription:
      'Sleeveless sapphire-navy peplum top richly worked in silver paisley embroidery over a crystal-dusted organza maxi skirt.',
    details: {
      fabric: 'Raw Silk Bodice & Sheer Crystal Organza Skirt',
      craftsmanship: 'Dense silver resham paisley & hand-tacked crystal droplets',
      silhouette: 'High-neck keyhole peplum with flared tiered maxi skirt',
      occasion: 'Cocktail Night, Mehendi, Destination Wedding',
      care: 'Steam lightly inside-out; dry clean only',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
  },
  {
    id: 4,
    slug: 'amethyst-purple-tiered-tulle-gown',
    name: 'Amethyst Purple Tiered Tulle Ruffle Gown',
    category: 'Atelier Evening Gown',
    price: 21000,
    rating: 4.9,
    reviewsCount: 112,
    x: 0.55,
    front: { src: purpleGownFront, w: 523, h: 1089 },
    side: { src: purpleGownSide, w: 478, h: 1270, restY: -0.24 },
    shortDescription:
      'Sculpted diagonal-pleated V-neck tulle gown belted with a sparkling silver crystal waist sash and seven airy cascading ruffle tiers.',
    details: {
      fabric: 'Layered Soft Illusion Tulle & Satin Lining',
      craftsmanship: 'Hand-ruched bodice pleats & crystal-beaded waistline belt',
      silhouette: 'V-neck flutter-sleeve bodice with volumetric tiered skirt',
      occasion: 'Gala, Prom, Red-Carpet & Reception Evenings',
      care: 'Spot clean belt; gentle steam only',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
  },
  {
    id: 5,
    slug: 'silver-silk-palazzo-banarasi-suit',
    name: 'Moonlight Silver Silk Kurta & Banarasi Set',
    category: 'Heritage Minimalist',
    price: 13800,
    rating: 4.7,
    reviewsCount: 63,
    x: 1.65,
    front: { src: silverSuitFront, w: 440, h: 1088 },
    side: { src: silverSuitSide, w: 366, h: 1211, restY: -0.2 },
    shortDescription:
      'Lustrous silver-grey silk front-slit straight kurta and wide palazzo trousers elevated with a deep navy Banarasi gold-woven dupatta.',
    details: {
      fabric: 'Chanderi Mulberry Silk & Woven Navy Banarasi Brocade',
      craftsmanship: 'Pearl button placket & antique gold gota lace edging',
      silhouette: 'Spaghetti-strap straight front-slit kurta with wide palazzos',
      occasion: 'Daytime Pooja, Festive Brunch, Intimate Ceremonies',
      care: 'Dry clean only; cool iron on reverse',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
  },
  {
    id: 6,
    slug: 'charcoal-slub-linen-maxi-dress',
    name: 'Charcoal Slub Linen Pleated Maxi Dress',
    category: 'Studio Daywear',
    price: 9400,
    rating: 4.8,
    reviewsCount: 89,
    x: 2.75,
    front: { src: charcoalMaxiFront, w: 485, h: 1118 },
    side: { src: charcoalMaxiSide, w: 264, h: 1242, restY: -0.06 },
    shortDescription:
      'Architectural heathered charcoal linen wrap maxi featuring a gathered surplice bodice, black-piped cap sleeves, and knife-pleated skirt.',
    details: {
      fabric: '100% Yarn-Dyed Slub Linen Cotton Blend',
      craftsmanship: 'Contrast black crochet trim & structured waist tailoring',
      silhouette: 'Surplice V-neck bodice with full-length pleated A-line flare',
      occasion: 'Gallery Openings, Resort Travel, Smart Daytime Wear',
      care: 'Gentle cold hand wash or dry clean; line dry in shade',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
  },
];

export function getDressBySlug(slug) {
  return DRESSES.find((dress) => dress.slug === slug);
}

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
