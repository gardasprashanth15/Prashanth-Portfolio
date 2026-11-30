export type CafeCategory =
  | 'espresso'
  | 'cold'
  | 'filter'
  | 'bakery'
  | 'savory'
  | 'retail';

export interface CafeProduct {
  id: string;
  name: string;
  price: number;
  category: CafeCategory;
  categoryLabel: string;
  originOrPrep: string;
  tastingNotes: string[];
  description: string;
  rating: string;
  reviewsCount: number;
  tag?: string;
  image?: string;
  imageAlt?: string;
  roastProfile?: {
    origin: string;
    process: string;
    altitude: string;
    notes: string;
    intensity: number; // 1 to 5
  };
  defaultOptions: string[];
  prepStatus: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ProductComment {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CafeOffer {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  timing: string;
  offerPrice: string;
  originalPrice: string;
  promoCode: string;
  productIds: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface CafeReview {
  id: string;
  author: string;
  role: string;
  favoriteItem: string;
  rating: number;
  quote: string;
  date: string;
}

export const HERO_ROASTERY_IMAGE = '/src/assets/images/hero_roastery_bar_1795968957687.jpg';
export const HERO_COZY_INTERIOR_IMAGE = '/src/assets/images/gallery_cozy_seating_1796016134943.jpg';

export const WHATSAPP_BOOKING_PHONE = '15550192849';

export const TODAY_OFFERS: CafeOffer[] = [
  {
    id: 'morning-pairing',
    badge: 'Morning Welcome Deal',
    title: 'Cortado + Warm Almond Croissant',
    subtitle:
      'Start your morning right with our velvety double-ristretto Cortado paired alongside a flaky, twice-baked almond croissant.',
    timing: 'Daily · 06:30 – 11:30 AM',
    offerPrice: '$8.00',
    originalPrice: '$9.75',
    promoCode: 'MORNINGPAIR',
    productIds: ['single-origin-cortado', 'almond-croissant'],
    image: '/src/assets/images/gallery_roast_table_1796016135124.jpg',
    imageAlt: 'Two cream ceramic coffee cups beside a flaky toasted almond croissant on a sunny oak table',
  },
  {
    id: 'afternoon-tea-cake',
    badge: 'Afternoon Treat · 15% Off',
    title: 'Uji Matcha Latte + Basque Cheesecake',
    subtitle:
      'Slow down after lunch with hand-whisked ceremonial Uji matcha and a creamy caramelized slice of Basque burnt cheesecake.',
    timing: 'Today · 13:00 – 17:00',
    offerPrice: '$10.85',
    originalPrice: '$12.75',
    promoCode: 'TEATIME15',
    productIds: ['ceremonial-matcha-latte', 'basque-cheesecake'],
    image: '/src/assets/images/item_basque_cheesecake_1795968959419.jpg',
    imageAlt: 'Slice of caramelized Basque burnt cheesecake served on a cream ceramic plate',
  },
  {
    id: 'first-bag-bonus',
    badge: 'Roaster’s Friend Offer',
    title: '15% Off Whole Beans + Free Courier Over $30',
    subtitle:
      'Brew Kōhi & Skov at home—apply code RADICALBEANS on our signature House Espresso bag and enjoy neighborhood delivery.',
    timing: 'All Day · Pickup or Delivery',
    offerPrice: '$13.60',
    originalPrice: '$16.00',
    promoCode: 'RADICALBEANS',
    productIds: ['house-espresso-blend'],
    image: '/src/assets/images/item_house_espresso_bag_1796015031301.jpg',
    imageAlt: 'Kōhi & Skov whole bean coffee bag roasted fresh in small batches',
  },
];

export const CAFE_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-interior',
    title: 'Morning Sun in the Dining Room',
    caption: 'Warm walnut tables, cream linen booths, and plenty of sunlight by the arched windows.',
    tag: 'The Cafe Space',
    image: '/src/assets/images/gallery_cozy_seating_1796016134943.jpg',
    alt: 'Sunlit Kōhi & Skov cafe interior with walnut wooden tables and cream linen booths',
    featured: true,
  },
  {
    id: 'gal-pour',
    title: 'Hand-Poured Microfoam',
    caption: 'Every espresso is dialed in each morning for sweet cocoa balance and silky steamed milk.',
    tag: 'Espresso Bar',
    image: '/src/assets/images/gallery_morning_pour_1796016135216.jpg',
    alt: 'Barista pouring rosetta latte art into a handmade cream ceramic mug at the walnut bar',
  },
  {
    id: 'gal-pastries',
    title: 'Out of the Oven at 5:30 AM',
    caption: 'Croissants, cardamom knots, and Basque burnt cheesecakes resting on warm marble.',
    tag: 'Morning Bakery',
    image: '/src/assets/images/gallery_pastry_counter_1796016135160.jpg',
    alt: 'Warm bakery counter filled with golden croissants, cardamom buns, and Basque cheesecake',
  },
  {
    id: 'gal-table',
    title: 'Slow Weekend Mornings',
    caption: 'Take your time over warm oak tables with a flat white and fresh pastry.',
    tag: 'Table Ritual',
    image: '/src/assets/images/gallery_roast_table_1796016135124.jpg',
    alt: 'Cream stoneware cups and almond croissant laid out on an oak cafe table',
  },
  {
    id: 'gal-roastery-bar',
    title: 'The Filter & Pour-Over Counter',
    caption: 'Single-origin Geisha lots brewed gently to highlight delicate jasmine and citrus notes.',
    tag: 'Slow Bar',
    image: '/src/assets/images/hero_roastery_bar_1795968957687.jpg',
    alt: 'Minimalist wooden specialty coffee bar with pour-over drippers and espresso machines',
  },
  {
    id: 'gal-kokuto',
    title: 'House Okinawa Brown Sugar Latte',
    caption: 'Rich molasses caramel folded over double espresso and creamy oat milk.',
    tag: 'Guest Favorite',
    image: '/src/assets/images/item_brown_sugar_latte_1795969434523.jpg',
    alt: 'Kyoto brown sugar oat latte with warm caramelized syrup ribbons in a glass',
  },
];

export const INITIAL_CAFE_REVIEWS: CafeReview[] = [
  {
    id: 'rev-1',
    author: 'Clara Lindqvist',
    role: 'Neighborhood Regular · Architect',
    favoriteItem: 'Cortado & Almond Croissant',
    rating: 5,
    quote:
      'Honestly the warmest living-room feeling in District 7. The morning pastry deal is unbeatable, and the baristas remember how you take your coffee.',
    date: 'Nov 28, 2026',
  },
  {
    id: 'rev-2',
    author: 'Mateo Alvarez',
    role: 'Weekend Brunch Guest',
    favoriteItem: 'Truffle Egg Brioche',
    rating: 5,
    quote:
      'Booked a sunlit window booth on WhatsApp in thirty seconds before heading over. Warm brioche, soft jazz, and the pistachio matcha had us lingering for two hours.',
    date: 'Nov 26, 2026',
  },
  {
    id: 'rev-3',
    author: 'Sora Takahashi',
    role: 'Freelance Illustrator',
    favoriteItem: 'Roasted Hojicha Oat Fog',
    rating: 5,
    quote:
      'Creamy walls, cozy walnut tables, and outlets tucked quietly along the banquette. Their low-caffeine hojicha latte got me through an entire afternoon deadline.',
    date: 'Nov 24, 2026',
  },
  {
    id: 'rev-4',
    author: 'Priya & Aaron Patel',
    role: 'Dog-Friendly Patio Regulars',
    favoriteItem: 'Kyoto Brown Sugar Latte',
    rating: 5,
    quote:
      'Brought our golden retriever on Sunday morning and got treated like family. The burnt Basque cheesecake and warm kokuto lattes taste homemade with real care.',
    date: 'Nov 21, 2026',
  },
];

export const CAFE_CATEGORIES: { id: CafeCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Full Menu' },
  { id: 'espresso', label: 'Espresso & Hot' },
  { id: 'cold', label: 'Iced & Signatures' },
  { id: 'filter', label: 'Pour-Over & Tea' },
  { id: 'bakery', label: 'Bakery & Patisserie' },
  { id: 'savory', label: 'Savory Kitchen' },
  { id: 'retail', label: 'Whole Beans & Gear' },
];

export const CAFE_PRODUCTS: CafeProduct[] = [
  {
    id: 'single-origin-cortado',
    name: 'Single-Origin Cortado',
    price: 4.5,
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    originOrPrep: 'Ethiopia · 4 oz · Double Ristretto',
    tastingNotes: ['Roasted Almond', 'Dark Cocoa', 'Velvet Milk'],
    description:
      'Double ristretto pulled from washed Ethiopian heirloom beans, balanced with equal parts silky steamed organic milk.',
    rating: '4.9',
    reviewsCount: 318,
    tag: 'House Standard',
    image: '/src/assets/images/item_espresso_cortado_1795968957558.jpg',
    imageAlt: 'Specialty cortado with rosetta microfoam in a speckled stoneware cup',
    defaultOptions: ['Double Ristretto', 'Whole Milk', '4 oz Ceramic'],
    prepStatus: 'Pulled to Order',
  },
  {
    id: 'flat-white',
    name: 'Classic Flat White',
    price: 4.75,
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    originOrPrep: 'Colombia & Brazil · 6 oz · Microfoam',
    tastingNotes: ['Toasted Hazelnut', 'Milk Chocolate', 'Caramel'],
    description:
      '18g house espresso topped with fine, glossy microfoam for a structured, naturally sweet espresso-forward cup.',
    rating: '4.8',
    reviewsCount: 412,
    image: '/src/assets/images/item_flat_white_1795969434195.jpg',
    imageAlt: 'Classic flat white coffee with glossy microfoam in a speckled ceramic cup',
    defaultOptions: ['Double Shot', 'Oat or Dairy', '6 oz'],
    prepStatus: 'Steamed 62°C',
  },
  {
    id: 'single-origin-americano',
    name: 'Single-Origin Americano',
    price: 4.0,
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    originOrPrep: 'Huehuetenango, Guatemala · 10 oz · 93°C',
    tastingNotes: ['Blood Orange', 'Cacao Nib', 'Brown Sugar'],
    description:
      'Double espresso pulled over remineralized 93°C hot water to preserve crema aromatics and bright stone-fruit clarity.',
    rating: '4.8',
    reviewsCount: 229,
    image: '/src/assets/images/item_americano_1796015029202.jpg',
    imageAlt: 'Hot single-origin Americano black coffee with golden crema in a matte stoneware mug',
    defaultOptions: ['Double Espresso', 'Hot or Iced', '10 oz'],
    prepStatus: 'Pulled Fresh',
  },
  {
    id: 'kyoto-brown-sugar-latte',
    name: 'Kyoto Brown Sugar Latte',
    price: 5.75,
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    originOrPrep: 'Okinawa Kokuto · 10 oz · Oat Milk',
    tastingNotes: ['Molasses', 'Warm Spice', 'Roasted Espresso'],
    description:
      'House-simmered Okinawa kokuto black sugar syrup folded into double espresso and creamy barista oat milk.',
    rating: '4.9',
    reviewsCount: 274,
    tag: 'Guest Favorite',
    image: '/src/assets/images/item_brown_sugar_latte_1795969434523.jpg',
    imageAlt: 'Kyoto brown sugar oat latte with swirling Okinawa molasses syrup in fluted glass',
    defaultOptions: ['Oat Milk', 'Kokuto Syrup', 'Hot or Iced'],
    prepStatus: 'House Infused',
  },
  {
    id: 'dirty-masala-chai',
    name: 'Spiced Dirty Masala Chai',
    price: 5.5,
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    originOrPrep: 'Assam Black Tea · Fresh Ginger · 1 Shot',
    tastingNotes: ['Green Cardamom', 'Black Pepper', 'Cacao Espresso'],
    description:
      'Small-batch Assam tea steeped with crushed cardamom pods, ginger root, and star anise, crowned with a bright espresso shot.',
    rating: '4.8',
    reviewsCount: 196,
    image: '/src/assets/images/item_masala_chai_1795969435526.jpg',
    imageAlt: 'Spiced dirty masala chai latte in a stoneware mug beside cardamom and star anise',
    defaultOptions: ['Single Espresso', 'House Chai', '10 oz'],
    prepStatus: 'Freshly Steeped',
  },
  {
    id: 'ube-latte',
    name: 'Purple Ube Cloud Latte',
    price: 6.5,
    category: 'cold',
    categoryLabel: 'Iced Signatures',
    originOrPrep: 'Iced · Double Shot · Whipped Oat Foam',
    tastingNotes: ['Roasted Ube', 'Vanilla Bean', 'Bright Espresso'],
    description:
      'House-infused purple yam cream layered beneath double-origin espresso and chilled oat microfoam.',
    rating: '4.9',
    reviewsCount: 420,
    tag: 'Signature Iced',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCcLcoHDpVTB4dWcVqutpY9XjE8vU96NyLvavrgLl_PdJfZG6VO5YK_kCdutbHQYsL0Ljz6kt2imtVFz3nXXF1ByHWTnHEzhB27vTqxGjH7-KSBQyHvnltV9J1H-WGNR7cnbCLjVr6AK1EpCfbow61EDsz2KnwLOwYMPZmmN3gEZz4HFIPjRoqUtR8O458uPmEu0qOfIK4uB0VFyLFU0kyehsxmKIPg2xp8Deeebw',
    imageAlt: 'Layered iced purple ube latte with double espresso and whipped oat foam',
    defaultOptions: ['Double Shot', 'Oat Milk', 'Ube Foam'],
    prepStatus: 'Cryo Sealed',
  },
  {
    id: 'nitro-cold-brew',
    name: '24-Hour Nitro Cold Brew',
    price: 5.5,
    category: 'cold',
    categoryLabel: 'Iced Signatures',
    originOrPrep: 'Ethiopian Yirgacheffe · Nitrogen Draft',
    tastingNotes: ['Blackcurrant', 'Dark Cacao', 'Velvet Cascade'],
    description:
      'Cold-steeped for 24 hours with high-elevation Ethiopian Yirgacheffe and infused with pure nitrogen on tap.',
    rating: '5.0',
    reviewsCount: 580,
    tag: 'On Tap',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVGsWKapzJw3aUVj_fWqz4XsuP2uSErEKZe4y6LbnYOYMzry-obb47bzoanUuF7hX_hZRQho2yTgm1xneIeXj0sh_WDkYvVylV-_sWuEtMpvSCBhvPf-wkF8S4rfjgOODgdCiQUeQ_cPPlD3UDegZASTQi0mV1tf5cqJCXI2PpWgbyzF2_K9q9-Hmkh99MVgcrbWn1YxTuc5JJZEDTWv5fwg2Vi7LqEdPWESi8Nw',
    imageAlt: 'Pint glass of cascading dark nitro cold brew with creamy microfoam head',
    defaultOptions: ['Yirgacheffe', '24h Steep', 'Nitro Draft'],
    prepStatus: 'Chilled 2°C',
  },
  {
    id: 'pistachio-matcha',
    name: 'Pistachio Cream Iced Matcha',
    price: 7.0,
    category: 'cold',
    categoryLabel: 'Iced Signatures',
    originOrPrep: 'Uji Matcha · Sicilian Pistachio Cream',
    tastingNotes: ['Roasted Pistachio', 'Sweet Grass', 'Sea Salt'],
    description:
      'Ceremonial Uji green tea whisked to order, finished under chilled Bronte pistachio cream cold foam.',
    rating: '4.9',
    reviewsCount: 640,
    tag: 'Bestseller',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCndp5ffJHi1ZWES2hH93Aqi0hDrTswA2SB9sZcb_usSXaHaUvJPf6GOUMGPwJjkFucK1xPC7G-h0w4C2MAPMSSkxtatPh7SP_j05-iKf6aGRKGbwe_k-lhV61oE_OQAdBGO7l43RPBH1GBQKnwzATdQ1r3DAfXm1RIl8qw_h5TXDI5gnXhc4iRxMWonehO5uXb-oXAJ-uNiBU5eNvn3kAES27GTbG0gnJpTro4LA',
    imageAlt: 'Iced ceremonial matcha layered under pistachio cream cold foam',
    defaultOptions: ['Uji Matcha', 'Pistachio Cream', 'Oat Milk'],
    prepStatus: 'Cryo Sealed',
  },
  {
    id: 'espresso-yuzu-tonic',
    name: 'Espresso Yuzu Tonic',
    price: 5.75,
    category: 'cold',
    categoryLabel: 'Iced Signatures',
    originOrPrep: 'Kenya AA · Kochi Yuzu · Dry Tonic',
    tastingNotes: ['Sparkling Citrus', 'Red Currant', 'Botanical Quinine'],
    description:
      'Bright Kenyan single-origin double espresso floated slowly over Japanese yuzu citrus peel and botanical tonic.',
    rating: '4.8',
    reviewsCount: 164,
    image: '/src/assets/images/item_yuzu_tonic_1795969435089.jpg',
    imageAlt: 'Iced espresso yuzu tonic in tall crystal glass with curl of yellow citrus peel',
    defaultOptions: ['Kenya AA', 'Yuzu Peel', 'Over Clear Ice'],
    prepStatus: 'Poured Crisp',
  },
  {
    id: 'espresso-affogato',
    name: 'Madagascar Vanilla Affogato',
    price: 6.25,
    category: 'cold',
    categoryLabel: 'Iced Signatures',
    originOrPrep: 'Fior di Latte Gelato · Hot Double Ristretto',
    tastingNotes: ['Vanilla Pod', 'Caramelized Crema', 'Sweet Cream'],
    description:
      'House-churned Madagascar vanilla bean gelato drowned tableside in a piping-hot double ristretto shot.',
    rating: '4.9',
    reviewsCount: 148,
    image: '/src/assets/images/item_affogato_1796015029517.jpg',
    imageAlt: 'Madagascar vanilla bean gelato affogato with hot espresso pouring over the scoop',
    defaultOptions: ['Double Ristretto', 'Vanilla Gelato', 'Served Chilled'],
    prepStatus: 'Drowned Fresh',
  },
  {
    id: 'pourover-panama-geisha',
    name: 'V60 Pour-Over: Panama Geisha',
    price: 8.5,
    category: 'filter',
    categoryLabel: 'Hand-Poured Filter',
    originOrPrep: 'Boquete, Panama · 93°C · 250ml Carafe',
    tastingNotes: ['White Jasmine', 'Bergamot', 'Honeyed Peach'],
    description:
      'Precision hand-poured in a ribbed glass V60 over a 3-minute bloom and pulse pour, served in a glass tasting carafe.',
    rating: '5.0',
    reviewsCount: 142,
    tag: 'Single Lot',
    image: '/src/assets/images/item_pourover_v60_1795968958369.jpg',
    imageAlt: 'Glass V60 pour-over dripper resting on a glass carafe of amber filter coffee',
    defaultOptions: ['93°C Pour', '1:16 Ratio', '250ml Carafe'],
    prepStatus: 'Brewed 3m 10s',
  },
  {
    id: 'ceremonial-matcha-latte',
    name: 'Uji Ceremonial Matcha Latte',
    price: 6.0,
    category: 'filter',
    categoryLabel: 'Tea & Matcha',
    originOrPrep: 'Uji, Kyoto · First Harvest · Chasen Whisked',
    tastingNotes: ['Sweet Umami', 'Fresh Bamboo', 'Creamy Finish'],
    description:
      'Stone-milled first-harvest Uji matcha hand-whisked with a bamboo chasen at 75°C and poured over oat milk.',
    rating: '4.9',
    reviewsCount: 389,
    tag: 'First Harvest',
    image: '/src/assets/images/item_matcha_latte_1795969434632.jpg',
    imageAlt: 'Ceremonial Uji matcha latte in a handmade ceramic chawan bowl beside bamboo whisk',
    defaultOptions: ['75°C Whisked', 'Oat Milk', 'Unsweetened'],
    prepStatus: 'Hand-Whisked',
  },
  {
    id: 'hojicha-oat-fog',
    name: 'Roasted Hojicha Oat Fog',
    price: 5.5,
    category: 'filter',
    categoryLabel: 'Tea & Matcha',
    originOrPrep: 'Kyoto Charcoal-Roasted Tea · Low Caffeine',
    tastingNotes: ['Toasted Hazelnut', 'Smoked Caramel', 'Oat Cream'],
    description:
      'Slow-roasted Kyoto green tea stems steamed with oat milk for a comforting, nutty, low-caffeine afternoon ritual.',
    rating: '4.8',
    reviewsCount: 128,
    image: '/src/assets/images/item_hojicha_fog_1796015029985.jpg',
    imageAlt: 'Warm roasted hojicha oat milk latte in a stoneware cup beside roasted tea leaves',
    defaultOptions: ['Low Caffeine', 'Oat Milk', 'Hot or Iced'],
    prepStatus: 'Whisked Smooth',
  },
  {
    id: 'almond-croissant',
    name: 'Twice-Baked Almond Croissant',
    price: 5.25,
    category: 'bakery',
    categoryLabel: 'Bakery & Patisserie',
    originOrPrep: 'Cultured French Butter · Almond Frangipane',
    tastingNotes: ['Toasted Almond', 'Rum Syrup', 'Flaky Pastry'],
    description:
      '27-layer laminated sourdough croissant filled with rich roasted almond frangipane and crowned with toasted flaked almonds.',
    rating: '4.9',
    reviewsCount: 356,
    tag: 'Morning Bake',
    image: '/src/assets/images/item_almond_croissant_1795968958740.jpg',
    imageAlt: 'Golden twice-baked almond croissant dusted with sugar on a stoneware plate',
    defaultOptions: ['Baked 5:30 AM', 'Frangipane Fill', 'Served Crisp'],
    prepStatus: 'Fresh Batch',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Valrhona Pain au Chocolat',
    price: 5.0,
    category: 'bakery',
    categoryLabel: 'Bakery & Patisserie',
    originOrPrep: '70% Guanaja Batons · Cultured Normandy Butter',
    tastingNotes: ['Dark Chocolate', 'Caramelized Crust', 'Cultured Butter'],
    description:
      'Crisp honeycomb-layered pastry wrapped around two batons of 70% Valrhona Guanaja dark chocolate.',
    rating: '4.9',
    reviewsCount: 288,
    tag: 'Morning Bake',
    image: '/src/assets/images/item_pain_au_chocolat_1795969435689.jpg',
    imageAlt: 'Freshly baked flaky pain au chocolat with dark chocolate batons on stoneware plate',
    defaultOptions: ['70% Valrhona', 'Baked 5:30 AM', 'Warm Pastry'],
    prepStatus: 'Fresh Batch',
  },
  {
    id: 'miso-cruffin',
    name: 'Miso Salted Caramel Cruffin',
    price: 4.95,
    category: 'bakery',
    categoryLabel: 'Bakery & Patisserie',
    originOrPrep: '72-Layer Brioche · White Miso · Maldon Salt',
    tastingNotes: ['Savory Miso', 'Burnt Caramel', 'Cultured Butter'],
    description:
      'Flaky croissant-muffin hybrid piped with umami-rich Kyoto white miso caramel and finished with Maldon sea salt.',
    rating: '4.8',
    reviewsCount: 310,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBiHCW_bEShM4FoplNqb33KcKnWgd8n8MeitvqgQKxTwAC2_L-_lfM0f_q147SGdomdTniQreUd0qTC8uSD3XOot2Zve7l3A2PIn0IHTe9msMPkUO7Gx0g7aWMbcqXq6TSOsM3nUXu7rY_IZqleGiKMeln63oWN4iFexyPBL9rXWkHCOdkaav80cI3Q7zKtZ-HGAh9i4I5A4vOqW4sbnZMeBEtSsWSN0_tt1v_GwQ',
    imageAlt: 'Flaky sugar-dusted pastry cruffin filled with golden miso salted caramel cream',
    defaultOptions: ['White Miso', 'Warm Glaze', 'Maldon Salt'],
    prepStatus: 'Warm Boxed',
  },
  {
    id: 'basque-cheesecake',
    name: 'Basque Burnt Cheesecake',
    price: 6.75,
    category: 'bakery',
    categoryLabel: 'Bakery & Patisserie',
    originOrPrep: 'Madagascar Vanilla · High-Heat Caramelized',
    tastingNotes: ['Toasted Sugar', 'Silky Custard', 'Crème Fraîche'],
    description:
      'San Sebastián style crustless cheesecake baked at high heat for a bittersweet caramelized top and molten custard center.',
    rating: '5.0',
    reviewsCount: 284,
    tag: 'Patisserie',
    image: '/src/assets/images/item_basque_cheesecake_1795968959419.jpg',
    imageAlt: 'Slice of Basque burnt cheesecake with caramelized top and creamy custard center',
    defaultOptions: ['Vanilla Bean', 'Chilled Slice', 'Gluten-Free'],
    prepStatus: 'Daily Slice',
  },
  {
    id: 'cardamom-bun',
    name: 'Cardamom Orange Morning Bun',
    price: 4.75,
    category: 'bakery',
    categoryLabel: 'Bakery & Patisserie',
    originOrPrep: 'Stone-Ground Cardamom · Seville Orange Zest',
    tastingNotes: ['Green Cardamom', 'Candied Citrus', 'Crisp Sugar'],
    description:
      'Hand-twisted Scandinavian laminated dough perfumed with freshly cracked green cardamom seeds and candied orange peel.',
    rating: '4.8',
    reviewsCount: 215,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDTEv24ddlZ4MjokdoOZhhPNrE35N3Ilqdx-9Ryo49CLXNd9P6OEOOoNxnwgGg3RE_tonK0iBSZF2ELRPRyhwz5GgJTm9tSV86GPUWbM945OtWQ2x6FJFL4eYUxauaHq5mY1Z_Vf345PrzFeURnd2ijy-2_oENQcHg3iz8mDMuGKrDkvpmhViAmT7GH50m18R01IKn3_095eM5ILC2IdTVZiM1drBanEs-3lEx_-A',
    imageAlt: 'Spiral cardamom morning bun with caramelized edges and orange zest',
    defaultOptions: ['Stone-Ground', 'Orange Zest', 'Nordic Twist'],
    prepStatus: 'Baked 7 AM',
  },
  {
    id: 'truffle-egg-brioche',
    name: 'Truffle Egg & Gruyère Brioche',
    price: 8.75,
    category: 'savory',
    categoryLabel: 'Savory Kitchen',
    originOrPrep: 'Pasture Eggs · Aged Gruyère · Chive Butter',
    tastingNotes: ['Aged Gruyère', 'Soft Folded Egg', 'Black Pepper'],
    description:
      'Warm toasted house brioche layered with soft-folded pasture eggs, melted 12-month Gruyère, and fresh chive herb butter.',
    rating: '4.9',
    reviewsCount: 247,
    tag: 'Morning Kitchen',
    image: '/src/assets/images/item_truffle_brioche_1795968959664.jpg',
    imageAlt: 'Toasted brioche breakfast sandwich with folded eggs, melted Gruyere, and chives',
    defaultOptions: ['House Brioche', 'Aged Gruyère', 'Fresh Chives'],
    prepStatus: 'Made Hot',
  },
  {
    id: 'kimchi-melt',
    name: 'Hot Honey Kimchi Sourdough Melt',
    price: 9.5,
    category: 'savory',
    categoryLabel: 'Savory Kitchen',
    originOrPrep: 'Country Sourdough · 24m Cheddar · House Kimchi',
    tastingNotes: ['Aged Cheddar', 'Tangy Kimchi', 'Habanero Honey'],
    description:
      'Naturally leavened country sourdough griddled crisp with sharp cheddar, house-fermented kimchi, and wildflower hot honey.',
    rating: '4.7',
    reviewsCount: 290,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCPyp1GSlN-oFsdiT-NYlugEed2i_-YHL41Z_HweQVMflTvzKnsRf-5phiSDXZ27gTjDpJ8bA-9lCMQ8O7Y0Oy2_dwGs6xdCZrosp_Y9pkmrNlUReKfvrflCW3KWDemyxypjSQzlTyVcEy45ZCR63v_PFHSuJ4EHR0W7Ui6crpF8bbga11g9thXx5h8DRFddvx_iMSSPugbcQg4pW4eqm--UOzvI3zSN3TutZd7fQ',
    imageAlt: 'Sourdough grilled cheese sandwich with aged cheddar, kimchi, and hot honey',
    defaultOptions: ['Sourdough', '24m Cheddar', 'Cut in Half'],
    prepStatus: 'Griddled Crisp',
  },
  {
    id: 'avocado-dukkah-toast',
    name: 'Avocado & Hazelnut Dukkah Toast',
    price: 10.5,
    category: 'savory',
    categoryLabel: 'Savory Kitchen',
    originOrPrep: 'Wild Levain · Meyer Lemon · Soft Herbs',
    tastingNotes: ['Toasted Hazelnut', 'Coriander Spice', 'Cold-Pressed Olive'],
    description:
      'Thick-cut griddled country sourdough topped with smashed Hass avocado, roasted hazelnut dukkah, preserved lemon, and micro herbs.',
    rating: '4.8',
    reviewsCount: 175,
    image: '/src/assets/images/item_avocado_toast_1796015030912.jpg',
    imageAlt: 'Toasted country sourdough avocado toast with crushed hazelnut dukkah and micro herbs',
    defaultOptions: ['Wild Levain', 'Hazelnut Dukkah', 'Plant-Based'],
    prepStatus: 'Plated Fresh',
  },
  {
    id: 'glitch-roast-beans',
    name: 'Anaerobic Gesha Beans (300g)',
    price: 18.0,
    category: 'retail',
    categoryLabel: 'Whole Beans & Gear',
    originOrPrep: 'Colombia · 1,980m · Cupping Score 92',
    tastingNotes: ['Wild Strawberry', 'Bergamot', 'Cacao Nib'],
    description:
      'Small-lot Colombian Gesha fermented anaerobically with wild yeast cultures. Roasted light-medium for filter or modern espresso.',
    rating: '5.0',
    reviewsCount: 180,
    tag: 'Micro-Lot #094',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBDh5bFV-8AkpogYBmmv3tQnpeIoImq3SI1R_GelDWoPI_ZuvGFlH_qDbdN_ZbUJ6kgJYshM7HEImSRLJq2-nxo4-kkzb74W_6PU4BJDscyYbrO2XW8-HLYGbD-pAIKhZPBrZ7vumQYi9tkTAsDoyxp88JJ0GMG9ei9nNCd88VPGPkd5cqj4ANLmt1DycBiq90svF780FV3jzjbddgzpGlMlFW0-Ui0dRlIJXi9rg',
    imageAlt: 'Resealable whole bean coffee pouch surrounded by roasted beans',
    defaultOptions: ['Whole Bean', 'Light-Medium', 'Nitrogen Sealed'],
    prepStatus: 'Roasted Tuesday',
  },
  {
    id: 'house-espresso-blend',
    name: 'Kōhi & Skov House Espresso (340g)',
    price: 16.0,
    category: 'retail',
    categoryLabel: 'Whole Beans & Gear',
    originOrPrep: 'Ethiopia & Brazil · Medium Roast · Whole Bean',
    tastingNotes: ['Praline', 'Dark Cherry', 'Velvet Cocoa'],
    description:
      'Our flagship daily espresso blend engineered for rich crema, chocolate sweetness, and effortless extraction at home.',
    rating: '4.9',
    reviewsCount: 312,
    image: '/src/assets/images/item_house_espresso_bag_1796015031301.jpg',
    imageAlt: 'Kōhi & Skov kraft and forest-green whole bean coffee bag on limestone plinth',
    defaultOptions: ['Whole Bean', 'Medium Roast', '340g Bag'],
    prepStatus: 'Fresh Batch',
  },
  {
    id: 'ceramic-tumbler',
    name: 'Stoneware Studio Tumbler (12oz)',
    price: 26.0,
    category: 'retail',
    categoryLabel: 'Whole Beans & Gear',
    originOrPrep: 'Hand-Thrown Ceramic · Double Wall',
    tastingNotes: ['12 oz Capacity', 'Matte Glaze', 'Dishwasher Safe'],
    description:
      'Ergonomic ribbed stoneware cup glazed in matte mineral tones, wheel-thrown in small batches by our local ceramic studio.',
    rating: '4.9',
    reviewsCount: 95,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCL2d0qeH90iRosm34CX-dIMIZPU93_tOrXo7XQk7seLdjz9qk76CXwYW9ITGtow3jJA6kX9kUxFZeNg92V5dz05Ee7kcvEGB-2rbGmNA2iT-8Y1OywihgJkRs5px5IHMm_kOAOfgVQbrPmBrow0W3Yi2fzBjejLmytCFf9raOu5veYRPkD_dQJG04w7scWgWx32e4c4MzQBzr6kK7qwG3OOz5LRUKQWcFPiYDLlQ',
    imageAlt: 'Handcrafted ceramic coffee tumbler with ribbed texture and matte glaze',
    defaultOptions: ['12 oz', 'Stoneware', 'Kiln Signed'],
    prepStatus: 'Studio Collab',
  },
  {
    id: 'oversized-tee',
    name: 'Heavyweight Kōhi & Skov Tee',
    price: 38.0,
    category: 'retail',
    categoryLabel: 'Whole Beans & Gear',
    originOrPrep: '280 GSM Organic Cotton · Relaxed Cut',
    tastingNotes: ['Unisex Sizing', '280 GSM', 'Screen Printed'],
    description:
      'Boxy drop-shoulder heavyweight organic cotton t-shirt featuring Kōhi & Skov archival typography.',
    rating: '4.9',
    reviewsCount: 112,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWfDFHM8n-jXcy5JL50bbxJUd-glG5B4m9c6lcyAq9X__LgLXvq1SwrZg9ipeELL4UuADthebXytpgxssPJahzQTWYCkkLE8MnEd9rdJvMV_vTvwuSC-0Jp7S6pyLgmeivROkHGvo8AKV3-KwJz1ZjuzAzsRAPHfRE95JBGEGoN8Wurp1ndK_LlmRw4cpwfnnizkVMKGh4-frdMScsMdG5Emi5f0oCktJm9vpXiQ',
    imageAlt: 'Heavyweight black graphic t-shirt from Kōhi & Skov Roastery',
    defaultOptions: ['Unisex M / L', '280 GSM', 'Organic Cotton'],
    prepStatus: 'Small Run',
  },
  {
    id: 'v60-dripper-kit',
    name: 'Ribbed Glass V60 Brew Kit',
    price: 34.0,
    category: 'retail',
    categoryLabel: 'Whole Beans & Gear',
    originOrPrep: 'Borosilicate 02 Dripper + Carafe + 100 Filters',
    tastingNotes: ['Size 02', 'Heat-Resistant Glass', 'Japanese Filters'],
    description:
      'Complete pour-over starter set including ribbed glass 02 cone dripper, 500ml server carafe, and 100 unbleached paper filters.',
    rating: '5.0',
    reviewsCount: 84,
    image: '/src/assets/images/item_v60_kit_1796015031171.jpg',
    imageAlt: 'Ribbed borosilicate glass V60 pour-over cone dripper and server with paper filters',
    defaultOptions: ['Size 02', '500ml Server', '100 Filters'],
    prepStatus: 'In Stock',
  },
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  { productId: 'single-origin-cortado', quantity: 1 },
  { productId: 'truffle-egg-brioche', quantity: 1 },
  { productId: 'glitch-roast-beans', quantity: 1 },
];

export const INITIAL_PRODUCT_COMMENTS: ProductComment[] = [
  {
    id: 'seed-cortado-1',
    productId: 'single-origin-cortado',
    author: 'Mina K.',
    rating: 5,
    comment: 'Balanced sweetness and clean cocoa finish. Best 4 oz pour in District 7.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-cortado-2',
    productId: 'single-origin-cortado',
    author: 'Devon P.',
    rating: 5,
    comment: 'Microfoam texture is consistently glossy and never over-steamed.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-flatwhite-1',
    productId: 'flat-white',
    author: 'Elena S.',
    rating: 5,
    comment: 'Rich hazelnut notes cut right through the oat milk. Daily morning staple.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-flatwhite-2',
    productId: 'flat-white',
    author: 'Marcus T.',
    rating: 4,
    comment: 'Great espresso-to-milk ratio, arrives hot even on courier delivery.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-americano-1',
    productId: 'single-origin-americano',
    author: 'Nadia W.',
    rating: 5,
    comment: 'Clean blood orange acidity with zero bitterness at the bottom of the cup.',
    createdAt: 'Nov 24',
  },
  {
    id: 'seed-americano-2',
    productId: 'single-origin-americano',
    author: 'Liam H.',
    rating: 5,
    comment: 'Crisp crema and super smooth over ice in the afternoon.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-brownsugar-1',
    productId: 'kyoto-brown-sugar-latte',
    author: 'Hana Y.',
    rating: 5,
    comment: 'The Okinawa kokuto syrup adds deep molasses warmth without masking the espresso.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-brownsugar-2',
    productId: 'kyoto-brown-sugar-latte',
    author: 'Caleb R.',
    rating: 5,
    comment: 'Ordered iced with oat milk twice this week already.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-chai-1',
    productId: 'dirty-masala-chai',
    author: 'Priya N.',
    rating: 5,
    comment: 'Real crushed ginger and green cardamom — tastes authentic, not from a concentrate.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-chai-2',
    productId: 'dirty-masala-chai',
    author: 'Owen B.',
    rating: 4,
    comment: 'Adding the single espresso shot gives it a great spiced cocoa kick.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-ube-1',
    productId: 'ube-latte',
    author: 'Julian R.',
    rating: 5,
    comment: 'Velvety oat foam and real roasted ube flavor without feeling overly sweet.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-ube-2',
    productId: 'ube-latte',
    author: 'Tessa L.',
    rating: 5,
    comment: 'Stays nicely layered during delivery and the double shot hits smoothly.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-nitro-1',
    productId: 'nitro-cold-brew',
    author: 'Theo G.',
    rating: 5,
    comment: 'Creamy cascade like stout beer with subtle berry notes from the Ethiopian beans.',
    createdAt: 'Nov 24',
  },
  {
    id: 'seed-nitro-2',
    productId: 'nitro-cold-brew',
    author: 'Aria M.',
    rating: 5,
    comment: 'Zero acidity bite and super refreshing without needing any sugar.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-pistachio-1',
    productId: 'pistachio-matcha',
    author: 'Chloe V.',
    rating: 5,
    comment: 'Salted pistachio cold foam paired with ceremonial matcha is an unreal combo.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-pistachio-2',
    productId: 'pistachio-matcha',
    author: 'Kenji F.',
    rating: 5,
    comment: 'Vibrant umami matcha underneath and nutty cream on top.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-yuzu-1',
    productId: 'espresso-yuzu-tonic',
    author: 'Noa C.',
    rating: 5,
    comment: 'Sparkling yuzu aromatics lift the Kenyan espresso — best warm-day drink.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-yuzu-2',
    productId: 'espresso-yuzu-tonic',
    author: 'Samir K.',
    rating: 4,
    comment: 'Bright citrus snap and dry tonic finish, super crisp.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-affogato-1',
    productId: 'espresso-affogato',
    author: 'Lucia M.',
    rating: 5,
    comment: 'Proper dense vanilla bean gelato that holds up against the hot double ristretto.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-affogato-2',
    productId: 'espresso-affogato',
    author: 'Evan J.',
    rating: 5,
    comment: 'Ideal afternoon dessert after lunch in District 7.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-geisha-1',
    productId: 'pourover-panama-geisha',
    author: 'Soren L.',
    rating: 5,
    comment: 'Bright jasmine aroma and tea-like clarity as it cools down.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-geisha-2',
    productId: 'pourover-panama-geisha',
    author: 'Yuki T.',
    rating: 5,
    comment: 'Worth every dollar — bergamot and white peach notes shine cleanly in the carafe.',
    createdAt: 'Nov 29',
  },
  {
    id: 'seed-matcha-1',
    productId: 'ceremonial-matcha-latte',
    author: 'Mei Z.',
    rating: 5,
    comment: 'Hand-whisked smooth with zero clumps and bright jade color.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-matcha-2',
    productId: 'ceremonial-matcha-latte',
    author: 'Daniel A.',
    rating: 5,
    comment: 'Clean sweet umami unsweetened — you can tell it is true first-harvest Uji.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-hojicha-1',
    productId: 'hojicha-oat-fog',
    author: 'Rina S.',
    rating: 5,
    comment: 'Toasty, nutty, and calming late-afternoon cup without the caffeine jitters.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-hojicha-2',
    productId: 'hojicha-oat-fog',
    author: 'Gabe W.',
    rating: 4,
    comment: 'Tastes like roasted hazelnuts and warm cocoa with oat milk.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-almond-1',
    productId: 'almond-croissant',
    author: 'Claire D.',
    rating: 5,
    comment: 'Crisp laminated edges and generous almond frangipane inside.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-almond-2',
    productId: 'almond-croissant',
    author: 'Oliver N.',
    rating: 5,
    comment: 'Shattering flaky crust and never soggy in the middle.',
    createdAt: 'Nov 29',
  },
  {
    id: 'seed-painchoc-1',
    productId: 'pain-au-chocolat',
    author: 'Camille B.',
    rating: 5,
    comment: 'Beautiful honeycomb crumb and bittersweet 70% dark chocolate inside.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-painchoc-2',
    productId: 'pain-au-chocolat',
    author: 'Noah R.',
    rating: 5,
    comment: 'Still slightly warm at 8 AM pickup — pairs effortlessly with a cortado.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-cruffin-1',
    productId: 'miso-cruffin',
    author: 'Ken T.',
    rating: 5,
    comment: 'The white miso caramel balances the sweetness with an addictive savory edge.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-cruffin-2',
    productId: 'miso-cruffin',
    author: 'Maya L.',
    rating: 5,
    comment: 'Flaky sugar-dusted layers and Maldon salt flakes on top.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-basque-1',
    productId: 'basque-cheesecake',
    author: 'Sofia G.',
    rating: 5,
    comment: 'Custardy center and deeply caramelized top — genuinely tastes like San Sebastián.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-basque-2',
    productId: 'basque-cheesecake',
    author: 'Arthur K.',
    rating: 5,
    comment: 'Rich without being heavy, amazing alongside a filter pour-over.',
    createdAt: 'Nov 29',
  },
  {
    id: 'seed-cardamom-1',
    productId: 'cardamom-bun',
    author: 'Freja E.',
    rating: 5,
    comment: 'Freshly cracked cardamom aroma hits as soon as you open the box.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-cardamom-2',
    productId: 'cardamom-bun',
    author: 'Ben C.',
    rating: 4,
    comment: 'Candied orange zest makes the caramelized bottom extra special.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-brioche-1',
    productId: 'truffle-egg-brioche',
    author: 'Hannah P.',
    rating: 5,
    comment: 'Soft-folded eggs and nutty Gruyère on buttery brioche — unbeatable breakfast.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-brioche-2',
    productId: 'truffle-egg-brioche',
    author: 'Lucas D.',
    rating: 5,
    comment: 'Arrived warm and intact via courier, chives brighten up the whole sandwich.',
    createdAt: 'Nov 29',
  },
  {
    id: 'seed-kimchi-1',
    productId: 'kimchi-melt',
    author: 'Joon S.',
    rating: 5,
    comment: 'Tangy house kimchi cuts right through the sharp aged cheddar and hot honey.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-kimchi-2',
    productId: 'kimchi-melt',
    author: 'Rachel V.',
    rating: 4,
    comment: 'Super crisp sourdough crust and generous cheese pull.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-avotoast-1',
    productId: 'avocado-dukkah-toast',
    author: 'Zoe F.',
    rating: 5,
    comment: 'The toasted hazelnut dukkah and preserved lemon elevate it way beyond standard toast.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-avotoast-2',
    productId: 'avocado-dukkah-toast',
    author: 'Miles H.',
    rating: 5,
    comment: 'Chewy sourdough crumb with great crunch from the spiced nuts.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-geshabeans-1',
    productId: 'glitch-roast-beans',
    author: 'Victor N.',
    rating: 5,
    comment: 'Dialed in on V60 at 92°C — explosive wild strawberry and bergamot aromatics.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-geshabeans-2',
    productId: 'glitch-roast-beans',
    author: 'Anya K.',
    rating: 5,
    comment: 'Roasted two days prior to arrival, rested cleanly for a week and brewed like a dream.',
    createdAt: 'Nov 29',
  },
  {
    id: 'seed-housebeans-1',
    productId: 'house-espresso-blend',
    author: 'Paul R.',
    rating: 5,
    comment: 'Super forgiving to dial in on my home machine with thick praline crema.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-housebeans-2',
    productId: 'house-espresso-blend',
    author: 'Nina W.',
    rating: 5,
    comment: 'Dark cherry sweetness works great both straight and with oat milk.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-tumbler-1',
    productId: 'ceramic-tumbler',
    author: 'Iris C.',
    rating: 5,
    comment: 'Double-walled stoneware keeps my flat white warm without burning my fingers.',
    createdAt: 'Nov 24',
  },
  {
    id: 'seed-tumbler-2',
    productId: 'ceramic-tumbler',
    author: 'Toby L.',
    rating: 5,
    comment: 'Tactile ribbed glaze feels great in the hand.',
    createdAt: 'Nov 27',
  },
  {
    id: 'seed-tee-1',
    productId: 'oversized-tee',
    author: 'Kieran M.',
    rating: 5,
    comment: 'Thick 280 GSM cotton holds its boxy drape even after multiple washes.',
    createdAt: 'Nov 25',
  },
  {
    id: 'seed-tee-2',
    productId: 'oversized-tee',
    author: 'Lea P.',
    rating: 5,
    comment: 'Crisp screen print and super comfortable collar ribbing.',
    createdAt: 'Nov 28',
  },
  {
    id: 'seed-v60kit-1',
    productId: 'v60-dripper-kit',
    author: 'Jonas H.',
    rating: 5,
    comment: 'Everything needed to start brewing single-origin filter coffee properly at home.',
    createdAt: 'Nov 26',
  },
  {
    id: 'seed-v60kit-2',
    productId: 'v60-dripper-kit',
    author: 'Tara D.',
    rating: 5,
    comment: 'Thick borosilicate glass carafe pours cleanly with zero drips.',
    createdAt: 'Nov 29',
  },
];

export const ROASTERY_STANDARDS = [
  {
    label: 'Roast Cadence',
    value: '21-Day Peak Rest',
    detail: 'Small-batch Loring roaster on Tuesdays',
  },
  {
    label: 'Water Chemistry',
    value: '93°C · 65 ppm TDS',
    detail: 'Remineralized reverse-osmosis line',
  },
  {
    label: 'Morning Lamination',
    value: 'Baked at 5:30 AM',
    detail: 'French cultured butter & wild levain',
  },
  {
    label: 'Local Dispatch',
    value: '18-Min Courier',
    detail: 'Insulated thermal craft pouches',
  },
];
