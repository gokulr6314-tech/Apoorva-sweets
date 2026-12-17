import { Product, ProductCategory, GiftWrapOption } from './types';

// Import uploaded images from components/Apoorva sweets/
import badhushaImg from './components/Apoorva sweets/Badhusha.jpg';
import blackForestCakeImg from './components/Apoorva sweets/Black Forest Cake.jpg';
import cashewMixtureImg from './components/Apoorva sweets/Cashew Mixture.jpg';
import chickenPuffImg from './components/Apoorva sweets/Chicken Puff.jpg';
import chocolateCakeImg from './components/Apoorva sweets/chocolate cake.jpg';
import chotaBarfiImg from './components/Apoorva sweets/Chota Barfi.jpg';
import cornMixtureImg from './components/Apoorva sweets/corn mixture.jpg';
import eggPuffImg from './components/Apoorva sweets/Egg Puff.jpg';
import gheeLadduImg from './components/Apoorva sweets/Ghee laddu.jpg';
import gheeMysorePakImg from './components/Apoorva sweets/Ghee Mysore pak.jpg';
import gulabJamunImg from './components/Apoorva sweets/Gulab jamun.jpg';
import halwaImg from './components/Apoorva sweets/Halwa.jpg';
import jangiriImg from './components/Apoorva sweets/Jangiri.jpg';
import kajuKatliImg from './components/Apoorva sweets/Kaju Katli.jpg';
import karaBoondhiImg from './components/Apoorva sweets/Kara boondhi.jpg';
import ladduImg from './components/Apoorva sweets/Laddu.jpg';
import milkBarfiImg from './components/Apoorva sweets/Milk Barfi.jpg';
import mixtureImg from './components/Apoorva sweets/Mixture.jpg';
import omapodiMixtureImg from './components/Apoorva sweets/Omapodi  mixture.jpg';
import paneerPuffImg from './components/Apoorva sweets/Paneer Puff.jpg';
import rasamlaiImg from './components/Apoorva sweets/Rasamlai.jpg';
import rasgullaImg from './components/Apoorva sweets/Rasgulla.jpg';
import soanPapdiImg from './components/Apoorva sweets/Soan Papdi.jpg';
import sweetSomasImg from './components/Apoorva sweets/Sweet Somas.jpg';
import vegPuffImg from './components/Apoorva sweets/Veg Puff.jpg';
import whiteForestCakeImg from './components/Apoorva sweets/White forest cake.jpg';
import vanillaPieceCakeImg from './assets/images/vanilla_piece_cake_1785663001043.jpg';
import vanillaCakeImg from './assets/images/vanilla_cake_celebration_1785663275012.jpg';
import samosaImg from './assets/images/crispy_samosa_snack_1785664886008.jpg';
import goldenVegPuffImg from './assets/images/golden_veg_puff_pastry_1785665073131.jpg';

export const GIFT_WRAPS: GiftWrapOption[] = [
  {
    id: 'classic-gold',
    name: 'Classic Gold',
    price: 50,
    colorClass: 'bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600',
    previewColor: '#D4AF37',
    description: 'Metallic gold paper finished with a rich crimson velvet ribbon. Exudes luxury.'
  },
  {
    id: 'festive-red',
    name: 'Festive Red',
    price: 40,
    colorClass: 'bg-gradient-to-br from-red-500 via-rose-600 to-red-800',
    previewColor: '#C0392B',
    description: 'Vibrant royal red paper with elegant gold-foiled traditional borders. Truly auspicious.'
  },
  {
    id: 'minimal-cream',
    name: 'Minimal Cream',
    price: 30,
    colorClass: 'bg-gradient-to-br from-orange-50 via-amber-100 to-orange-100',
    previewColor: '#FDF6E9',
    description: 'Textured ivory handmade paper completed with a raw jute string and marigold tag.'
  }
];

export const PRODUCTS: Product[] = [
  // --- SPECIAL SWEETS ---
  {
    id: 'sweet-kaju-katli',
    name: 'Kaju Katli',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 180, // for 200g (smallest option)
    description: 'Thin, melt-in-mouth cashew fudge diamond shapes adorned with premium silver vark.',
    image: kajuKatliImg,
    rating: 4.9,
    weightGrams: 200,
    badge: 'Royal Favorite',
    tags: ['Pure Ghee', 'Premium Cashew'],
    weightOptions: [200, 400, 800]
  },
  {
    id: 'sweet-ghee-mysore-pak',
    name: 'Ghee Mysore Pak',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 200, // for 250g
    description: 'Legendary southern delight that melts instantly, crafted from premium gram flour, sugar, and rich warm ghee.',
    image: gheeMysorePakImg,
    rating: 4.8,
    weightGrams: 250,
    badge: 'Best Seller',
    tags: ['Pure Ghee', 'Traditional'],
    weightOptions: [250, 500]
  },
  {
    id: 'sweet-chota-barfi',
    name: 'Chota Barfi',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 150, // for 250g
    description: 'Bite-sized delicate milk solids barfi fudge infused with premium cardamom.',
    image: chotaBarfiImg,
    rating: 4.7,
    weightGrams: 250,
    tags: ['Milk Rich'],
    weightOptions: [250, 500]
  },
  {
    id: 'sweet-jangiri',
    name: 'Jangiri',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 140, // for 250g
    description: 'Traditional flower-shaped juicy sweet made of ground black gram batter fried and immersed in sugar syrup.',
    image: jangiriImg,
    rating: 4.8,
    weightGrams: 250,
    tags: ['Traditional', 'Juicy Delight'],
    weightOptions: [250, 500]
  },

  {
    id: 'sweet-milk-barfi',
    name: 'Milk Barfi',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 85, // for 100g
    description: 'Classic and rich Indian milk fudge prepared by slow cooking milk solids with sugar.',
    image: milkBarfiImg,
    rating: 4.7,
    weightGrams: 100,
    tags: ['Milk Pure'],
    weightOptions: [100, 200, 400]
  },
  {
    id: 'sweet-ghee-laddu',
    name: 'Ghee Laddu',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 75, // for 100g
    description: 'Gram flour pearls fried to golden crispness in pure cow ghee and compressed into sweet rounds.',
    image: gheeLadduImg,
    rating: 4.9,
    weightGrams: 100,
    badge: '100% Ghee',
    tags: ['Pure Ghee'],
    weightOptions: [100, 200, 400]
  },
  {
    id: 'sweet-soan-papdi',
    name: 'Soan papdi',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 150, // for 250g
    description: 'Crisp, flaky, and multi-layered sweet dessert cubes enriched with almonds and pistachios.',
    image: soanPapdiImg,
    rating: 4.6,
    weightGrams: 250,
    tags: ['Crisp & Flaky']
  },
  {
    id: 'sweet-halwa',
    name: 'Halwa',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 160, // for 250g
    description: 'Authentic glossy wheat halwa slow cooked in brass vessels with pure ghee and cashew pieces.',
    image: halwaImg,
    rating: 4.8,
    weightGrams: 250,
    tags: ['Ghee Loaded']
  },
  {
    id: 'sweet-laddu',
    name: 'Laddu',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 130, // for 250g
    description: 'Boondi laddu flavored with green cardamom, melon seeds, and edible camphor hints.',
    image: ladduImg,
    rating: 4.8,
    weightGrams: 250,
    tags: ['Traditional']
  },
  {
    id: 'sweet-badhusha',
    name: 'Badhusha',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 140, // for 250g
    description: 'Glazed, flaky soft doughnut-like Indian sweet made of refined flour ghee and sugar syrup coating.',
    image: badhushaImg,
    rating: 4.5,
    weightGrams: 250,
    tags: ['Soft Inside']
  },
  {
    id: 'sweet-samosa',
    name: 'Sweet Somas',
    category: ProductCategory.SWEETS,
    subCategory: 'Special sweets',
    price: 150, // for 250g
    description: 'Crispy pastry shells stuffed with a sweet and fragrant filling of grated coconut, mawa, and dry fruits.',
    image: sweetSomasImg,
    rating: 4.6,
    weightGrams: 250,
    tags: ['Crispy Sweet']
  },

  // --- BENGALI SWEETS ---
  {
    id: 'sweet-bengali-rasmalai',
    name: 'Rasmalai',
    category: ProductCategory.SWEETS,
    subCategory: 'Bengali sweets',
    price: 180, // per 250g
    description: 'Soft, spongy cottage cheese patties immersed in saffron-infused chilled sweet condensed milk.',
    image: rasamlaiImg,
    rating: 4.9,
    weightGrams: 250,
    badge: 'Chilled Delight',
    tags: ['Fresh Chhena', 'Best Seller']
  },
  {
    id: 'sweet-bengali-gulab-jamun',
    name: 'Gulab Jamun',
    category: ProductCategory.SWEETS,
    subCategory: 'Bengali sweets',
    price: 140, // per 250g
    description: 'Classic milk solid dumplings fried to a perfect brown and soaked in rich cardamom rose syrup.',
    image: gulabJamunImg,
    rating: 4.8,
    weightGrams: 250,
    tags: ['Classic Hot']
  },
  {
    id: 'sweet-bengali-rasagulla',
    name: 'Rasagulla',
    category: ProductCategory.SWEETS,
    subCategory: 'Bengali sweets',
    price: 130, // per 250g
    description: 'Spongy, lightweight, juicy white chhena balls sweetened in a delicate sugar syrup.',
    image: rasgullaImg,
    rating: 4.9,
    weightGrams: 250,
    badge: 'Juicy Spongy',
    tags: ['Fresh Chhena']
  },

  // --- CAKE ITEMS (CELEBRATION) ---
  {
    id: 'cake-black-forest',
    name: 'Black forest',
    category: ProductCategory.CAKES,
    subCategory: 'Cake items',
    price: 450, // 0.5 kg
    description: 'Rich chocolate sponge layers filled with whipped fresh cream, sour cherries, and shaved dark chocolate flakes.',
    image: blackForestCakeImg,
    rating: 4.8,
    isCustomizableCake: true,
    flavors: ['Classic Cherry Black Forest', 'Double Chocolate Forest'],
    sizes: ['0.5 kg', '1.0 kg', '2.0 kg'],
    badge: 'Favorite',
    tags: ['Eggless Available']
  },
  {
    id: 'cake-white-forest',
    name: 'White forest',
    category: ProductCategory.CAKES,
    subCategory: 'Cake items',
    price: 480, // 0.5 kg
    description: 'A light vanilla sponge layered with juicy white cherries, fresh cream frosting, and elegant white chocolate curls.',
    image: whiteForestCakeImg,
    rating: 4.7,
    isCustomizableCake: true,
    flavors: ['Classic White Forest', 'Vanilla Cream Sensation'],
    sizes: ['0.5 kg', '1.0 kg'],
    tags: ['Eggless Available']
  },
  {
    id: 'cake-chocolate',
    name: 'Chocolate cake',
    category: ProductCategory.CAKES,
    subCategory: 'Cake items',
    price: 520, // 0.5 kg
    description: 'Deep, rich chocolate sponge covered in silky chocolate fudge ganache frosting. Absolute decadence.',
    image: chocolateCakeImg,
    rating: 4.9,
    isCustomizableCake: true,
    flavors: ['Dark Fudge Ganache', 'Creamy Milk Chocolate', 'Swiss Premium Chocolate'],
    sizes: ['0.5 kg', '1.0 kg', '2.0 kg'],
    badge: 'Top Rated',
    tags: ['Eggless Available']
  },
  {
    id: 'cake-honey',
    name: 'Honey cake',
    category: ProductCategory.CAKES,
    subCategory: 'Cake items',
    price: 400, // 0.5 kg
    description: 'Traditional moist sponge cake soaked in delicious honey syrup, coated with mixed fruit jam and desiccated coconut.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    isCustomizableCake: true,
    flavors: ['Classic Honey Jam', 'Saffron Honey Sensation'],
    sizes: ['0.5 kg', '1.0 kg'],
    tags: ['Eggless Available']
  },
  {
    id: 'cake-vanilla',
    name: 'Vanilla cake',
    category: ProductCategory.CAKES,
    subCategory: 'Cake items',
    price: 380, // 0.5 kg
    description: 'Super fluffy vanilla sponge with light-as-air vanilla bean whipped cream frosting.',
    image: vanillaCakeImg,
    rating: 4.5,
    isCustomizableCake: true,
    flavors: ['Madagascar Vanilla Bean', 'French Cream Vanilla'],
    sizes: ['0.5 kg', '1.0 kg', '2.0 kg'],
    tags: ['Eggless Available']
  },

  // --- PIECE CAKES ---
  {
    id: 'piece-strawberry',
    name: 'Strawberry Piece Cake',
    category: ProductCategory.CAKES,
    subCategory: 'Piece cake',
    price: 70,
    description: 'Single portion slice of soft sponge cake layered with fresh strawberry puree and cream.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    tags: ['Eggless', 'Per Slice']
  },
  {
    id: 'piece-pineapple',
    name: 'Pineapple Piece Cake',
    category: ProductCategory.CAKES,
    subCategory: 'Piece cake',
    price: 65,
    description: 'Single portion slice loaded with sweet-and-sour pineapple chunks and light cream frosting.',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    tags: ['Eggless', 'Per Slice']
  },
  {
    id: 'piece-chocobar',
    name: 'Chocobar Piece Cake',
    category: ProductCategory.CAKES,
    subCategory: 'Piece cake',
    price: 80,
    description: 'Decadent chocolate cake bar with a crunchy, outer chocolate-dip coat. Highly fun to eat.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    tags: ['Eggless', 'Best Seller']
  },
  {
    id: 'piece-chocolate',
    name: 'Chocolate Piece Cake',
    category: ProductCategory.CAKES,
    subCategory: 'Piece cake',
    price: 75,
    description: 'Rich and moist individual chocolate slice with fudgy cocoa buttercream icing.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    tags: ['Eggless', 'Per Slice']
  },
  {
    id: 'piece-vanilla',
    name: 'Vanilla Piece Cake',
    category: ProductCategory.CAKES,
    subCategory: 'Piece cake',
    price: 60,
    description: 'Elegant individual slice of light and classic vanilla cream cake.',
    image: vanillaPieceCakeImg,
    rating: 4.4,
    tags: ['Eggless', 'Per Slice']
  },
  {
    id: 'piece-honey',
    name: 'Honey Piece Cake',
    category: ProductCategory.CAKES,
    subCategory: 'Piece cake',
    price: 70,
    description: 'Soft slice of honey-infused cake with a sweet top layer of mixed fruit jam.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    tags: ['Eggless', 'Per Slice']
  },

  // --- PUFF ITEMS ---
  {
    id: 'puff-egg',
    name: 'Egg puff',
    category: ProductCategory.PUFFS,
    subCategory: 'Puff items',
    price: 35,
    description: 'Crispy, flaky baked pastry turnover containing half of a boiled egg in sweet caramelized onion masala.',
    image: eggPuffImg,
    rating: 4.8,
    badge: 'Popular',
    tags: ['Contains Egg', 'Spicy']
  },
  {
    id: 'puff-veg',
    name: 'Veg puff',
    category: ProductCategory.PUFFS,
    subCategory: 'Puff items',
    price: 30,
    description: 'Golden-layered puff pastry filled with delicious, spiced mash of potato, green peas, and carrots.',
    image: samosaImg,
    rating: 4.7,
    tags: ['100% Veg', 'Medium Spicy']
  },
  {
    id: 'puff-chicken',
    name: 'Chicken puff',
    category: ProductCategory.PUFFS,
    subCategory: 'Puff items',
    price: 45,
    description: 'Crisp layered pastry enclosing a delicious, slow-cooked juicy chicken keema masala filling.',
    image: chickenPuffImg,
    rating: 4.9,
    badge: 'New',
    tags: ['Non-Veg', 'Spicy']
  },
  {
    id: 'puff-samosa',
    name: 'Samosa',
    category: ProductCategory.PUFFS,
    subCategory: 'Puff items',
    price: 20,
    description: 'Flaky triangular pocket stuffed with slow cooked potatoes, sweet peas, coriander, and hot spices.',
    image: vegPuffImg,
    rating: 4.8,
    badge: 'Warm',
    tags: ['100% Veg', 'Spicy']
  },
  {
    id: 'puff-paneer',
    name: 'Paneer puff',
    category: ProductCategory.PUFFS,
    subCategory: 'Puff items',
    price: 40,
    description: 'Delectably flaky golden puff pastry stuffed with a rich and spicy paneer (cottage cheese) filling.',
    image: paneerPuffImg,
    rating: 4.8,
    tags: ['100% Veg', 'Spicy Paneer']
  },

  // --- SAVOURIES ---
  {
    id: 'savoury-kara-mixture',
    name: 'Kara Mixture',
    category: ProductCategory.SAVOURIES,
    subCategory: 'Savouries',
    price: 90, // for 200g
    description: 'An aromatic crunchy blend of chickpea sev, roasted peanuts, fried lentils, and curry leaves with spices.',
    image: mixtureImg,
    rating: 4.8,
    weightGrams: 200,
    tags: ['Spicy', 'Crispy'],
    weightOptions: [200, 400, 1000]
  },
  {
    id: 'savoury-spl-cashew-mixture',
    name: 'Spl-cashew mixture',
    category: ProductCategory.SAVOURIES,
    subCategory: 'Savouries',
    price: 150, // for 200g
    description: 'A luxurious royal mixture overflowing with golden fried split cashews, raisins, and mild spices.',
    image: cashewMixtureImg,
    rating: 4.9,
    weightGrams: 200,
    badge: 'Premium',
    tags: ['Mild', 'Rich Nutty'],
    weightOptions: [200, 400, 1000]
  },
  {
    id: 'savoury-corn-mixture',
    name: 'Corn mixture',
    category: ProductCategory.SAVOURIES,
    subCategory: 'Savouries',
    price: 80, // for 200g
    description: 'Crunchy golden sweet corn flakes tossed with peanuts, chili powder, and green curry leaves.',
    image: cornMixtureImg,
    rating: 4.6,
    weightGrams: 200,
    tags: ['Tangy', 'Light Crunch'],
    weightOptions: [200, 400, 1000]
  },
  {
    id: 'savoury-kaara-bondhi',
    name: 'Kaara bondhi',
    category: ProductCategory.SAVOURIES,
    subCategory: 'Savouries',
    price: 75, // for 200g
    description: 'Crispy fried tiny chickpea batter balls generously seasoned with chili powder, salt, and peanuts.',
    image: karaBoondhiImg,
    rating: 4.7,
    weightGrams: 200,
    tags: ['Spicy'],
    weightOptions: [200, 400, 1000]
  },
  {
    id: 'savoury-omapodi-mixture',
    name: 'Omapodi Mixture',
    category: ProductCategory.SAVOURIES,
    subCategory: 'Savouries',
    price: 85, // for 200g
    description: 'Thin and crispy chickpea sev spiced with carom seed (omam) oil, extremely light and delicious.',
    image: omapodiMixtureImg,
    rating: 4.8,
    weightGrams: 200,
    tags: ['Digestive', 'Very Mild'],
    weightOptions: [200, 400, 1000]
  }
];
