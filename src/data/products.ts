import { Product, Category, Review } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'smartphones',
    name: 'Smartphones & Tablets',
    slug: 'smartphones',
    description: 'Explore the latest cellular technology with high refresh rate screens, advanced cameras, and lightning fast processors.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
    icon: 'Smartphone'
  },
  {
    id: 'laptops',
    name: 'Laptops & Computers',
    slug: 'laptops',
    description: 'Boost your productivity or gaming with next-generation laptops, curved monitors, and powerful performance computing.',
    image: 'https://images.unsplash.com/photo-1496181130204-7552cc145cdb?w=600&q=80',
    icon: 'Laptop'
  },
  {
    id: 'audio',
    name: 'Audio & Headphones',
    slug: 'audio',
    description: 'Immerse yourself in premium acoustic performance, active noise-cancelling headphones, and portable smart speakers.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    icon: 'Headphones'
  },
  {
    id: 'wearables',
    name: 'Smart Wearables',
    slug: 'wearables',
    description: 'Keep track of your health, notifications, and athletic performance with stunning smartwatches and active trackers.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    icon: 'Watch'
  },
  {
    id: 'cameras',
    name: 'Cameras & Photography',
    slug: 'cameras',
    description: 'Capture life’s most precious moments with professional mirrorless cameras, high-definition action cams, and premium lenses.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
    icon: 'Camera'
  },
  {
    id: 'smarthome',
    name: 'Smart Home & Accessories',
    slug: 'smarthome',
    description: 'Create a fully connected ecosystem with intelligent lighting, mechanical keyboards, smart assistants, and portable storage.',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&q=80',
    icon: 'Home'
  }
];

export const PRODUCTS: Product[] = [
  // CATEGORY: smartphones (4 products)
  {
    id: 'p1',
    name: 'Apex Phone 15 Pro Max',
    slug: 'apex-phone-15-pro-max',
    price: 385000,
    originalPrice: 420000,
    category: 'smartphones',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 148,
    shortDescription: 'The ultimate flagship smartphone with a Titanium chassis, 120Hz LTPO display, and groundbreaking triple-lens 48MP zoom camera system.',
    description: 'Take your mobile experience to the absolute peak with the Apex Phone 15 Pro Max. Encased in a beautiful, military-grade brushed titanium chassis, it delivers unprecedented durability while remaining exceptionally light. The gorgeous 6.7-inch Super Retina LTPO OLED screen runs at a buttery-smooth 120Hz refresh rate, supporting dynamic color grading. Equipped with the class-leading Bionic Neural 4nm processor, multi-tasking is instantaneous and graphics-heavy gaming runs at max framerates. The revolutionary camera features a 5x optical zoom lens, allowing you to capture pristine detail from far away, while the specialized Cinematic video stabilization guarantees movie-theater quality videos on the go.',
    features: [
      '6.7" Super Retina LTPO 120Hz OLED Display',
      'Aerospace-Grade Brushed Titanium Frame',
      'Bionic Neural 4nm Supercharged Processor',
      'Pro 48MP Triple-Lens Camera System with 5x Telephoto Zoom',
      'Advanced Thermal Management for high-sustained gaming',
      'IP68 Dust and Water Resistance up to 6 meters'
    ],
    specs: {
      'Display': '6.7-inch OLED, 120Hz, HDR10+, 2000 nits Peak',
      'Processor': 'Neural-Bionic Octa-core 4nm chip',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB UFS 4.0',
      'Main Camera': '48MP (Wide) + 12MP (Ultrawide) + 12MP (5x Optical)',
      'Battery': '4,500 mAh with 30W wireless charging',
      'OS': 'Apex OS 18'
    },
    badge: 'Best Seller',
    stock: 15
  },
  {
    id: 'p2',
    name: 'Horizon Fold Ultra',
    slug: 'horizon-fold-ultra',
    price: 450000,
    originalPrice: 480000,
    category: 'smartphones',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 64,
    shortDescription: 'A revolutionary tablet-sized folding screen in a pocket-friendly form factor. Features zero-gap hinge technology and a dual stylus interface.',
    description: 'Unfold the future with the Horizon Fold Ultra. This cutting-edge hybrid device seamlessly transitions from a compact, sleek 6.2-inch smartphone into an expansive, jaw-dropping 7.8-inch multi-tasking tablet workspace. Engineered with our robust zero-gap armored hinge, it ensures near-invisible screen folding while maintaining dust protection. Multitask with up to three active windows simultaneously, and utilize the responsive stylus accessory to sketch, sign contracts, or jot down meeting notes on the fly. Capture stunning selfies with under-display camera technology and enjoy heavy media consumption with dual-firing custom tuned speakers.',
    features: [
      '7.8" Foldable Dynamic AMOLED 2X Main Screen',
      '6.2" External Super AMOLED Cover Display',
      'Zero-Gap Armor Hinge with Dual-Coil Flex Support',
      'Full Stylus Pen Active Recognition',
      'Split-Screen Multitasking Optimizer for up to 3 active apps'
    ],
    specs: {
      'Main Screen': '7.8-inch Foldable AMOLED, 120Hz, 1800 nits',
      'Cover Screen': '6.2-inch AMOLED, 120Hz',
      'Processor': 'Octa-Core Snapdragon Elite Gen 3',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB UFS 4.0',
      'Camera': '50MP Main + 12MP Telephoto + 10MP Front Under-Display',
      'Battery': '5,000 mAh Dual-Cell, 45W Fast Charging'
    },
    badge: 'New',
    stock: 8
  },
  {
    id: 'p3',
    name: 'Vortex Lite 5G',
    slug: 'vortex-lite-5g',
    price: 750000/10, // 75,000 PKR
    originalPrice: 85000,
    category: 'smartphones',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80'
    ],
    rating: 4.5,
    reviewsCount: 92,
    shortDescription: 'Flagship speed made accessible. Features high-capacity battery, responsive 5G speeds, and high-res audio.',
    description: 'Vortex Lite 5G brings premium-level engineering into a budget-conscious price bracket. Packed with high-efficiency 5G connectivity, streaming movies or downloading heavy spreadsheets happens in seconds. The beautiful 6.5-inch high-contrast display offers stunning visual reproduction, and the monstrous 6,000 mAh battery easily lasts up to two full days of high-intensity use on a single charge. It also contains dual stereo speakers certified for High-Res Audio output, bringing premium clarity to your music library.',
    features: [
      'High-Speed 5G Connectivity support',
      'Monster 6000 mAh All-Week Battery Life',
      'Fluid 90Hz High-Contrast IPS Display',
      'Dual Stereo Speaker Array with Dolby Atmos integration'
    ],
    specs: {
      'Display': '6.5-inch IPS LCD, 90Hz, Full HD+',
      'Processor': 'Dimensity 7050 Octa-Core',
      'RAM': '8GB LPDDR4X',
      'Storage': '128GB (Expandable up to 1TB)',
      'Camera': '64MP Dual Rear Camera + 16MP Selfie',
      'Battery': '6,000 mAh with 25W Fast Charge'
    },
    stock: 30
  },
  {
    id: 'p4',
    name: 'NeoPad Creator 11',
    slug: 'neopad-creator-11',
    price: 135000,
    originalPrice: 155000,
    category: 'smartphones',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 110,
    shortDescription: 'The perfect companion for digital artists and professionals. Features an ultra-accurate Liquid Color screen and pressure-sensitive active drawing surface.',
    description: 'The NeoPad Creator 11 is designed from the ground up for artists, note-takers, and business leaders. Its breathtaking 11-inch screen features a specialized matte-texture finish that mimics the tactile drag of writing on real paper, while offering true-to-life DCI-P3 professional color accuracy. Complete with a pressure-sensitive active stylus in the box, sketching intricate details or writing handwritten notes feels second nature. With an ultra-slim 5.9mm profile, it is incredibly portable and easily slides into any briefcase.',
    features: [
      '11" Paper-Tactile Liquid IPS Display',
      'Active Pressure-Sensitive Stylus included in Box',
      'Professional Grade DCI-P3 Wide Color Space Color-Calibrated',
      'Ultra-Slim 5.9mm Aircraft-Aluminium Design'
    ],
    specs: {
      'Display': '11-inch IPS, 120Hz, 100% DCI-P3, Matte-Finish',
      'Processor': 'M2 Core High-Performance Chip',
      'RAM': '8GB LPDDR5',
      'Storage': '256GB NVMe Storage',
      'Camera': '12MP Main Camera + 12MP Ultra-wide Face-Tracking Front',
      'Battery': '8,200 mAh with 35W Power Delivery'
    },
    badge: 'Featured',
    stock: 12
  },

  // CATEGORY: laptops (4 products)
  {
    id: 'p5',
    name: 'AeroBook Pro Carbon',
    slug: 'aerobook-pro-carbon',
    price: 345000,
    originalPrice: 380000,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1496181130204-7552cc145cdb?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1496181130204-7552cc145cdb?w=800&q=80',
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 215,
    shortDescription: 'The pinnacle of ultralight professional engineering. Features a forged Carbon-Fiber weave, 14-inch 3K OLED screen, and 20 hours of battery life.',
    description: 'Experience pure uncompromised power in the thinnest structure possible with the AeroBook Pro Carbon. Crafted utilizing a revolutionary forged aerospace carbon-fiber weave top cover, it achieves maximum structural rigidity while weighing a feather-light 1.1 kg. Built for remote executives and professional developers, the stunning 14-inch 3K infinite-contrast OLED display delivers deep blacks and mesmerizing color contrast. Power through heavy compiler workloads, extensive CAD files, or multiple 4K video feeds with the energy-efficient 10-core Neural-Link computing engine, backed by an impressive, all-day battery life of up to 20 continuous hours.',
    features: [
      'Forged Aerospace Carbon-Fiber Premium Chassis',
      '14" 3K Infinite-Contrast HDR OLED Display (16:10)',
      'Supercharged 10-core Neural-Link Computing Processor',
      'Up to 20 Hours of Verified Video Playback Battery Life',
      'Premium Silent Mechanical Backlit Keyboard'
    ],
    specs: {
      'Screen': '14-inch OLED, 3000 x 1880, 120Hz, HDR500',
      'CPU': 'Neural-Link v3 10-Core SoC',
      'GPU': 'Integrated 16-Core Graphics Engine',
      'RAM': '16GB Unified LPDDR5X',
      'Storage': '1TB PCIe 4.0 NVMe SSD',
      'Ports': '2x USB4 / Thunderbolt 4, HDMI 2.1, MicroSD Slot',
      'Weight': '1.1 kg (2.4 lbs)'
    },
    badge: 'Best Seller',
    stock: 14
  },
  {
    id: 'p6',
    name: 'Titan Forge 17X Gaming Laptop',
    slug: 'titan-forge-17x-gaming-laptop',
    price: 495000,
    originalPrice: 550000,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2fe536?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2fe536?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 78,
    shortDescription: 'Desktop-crushing gaming hardware. Equipped with liquid metal cooling, mechanical keys, and top-tier GPU.',
    description: 'Crush the competition with the Titan Forge 17X, a desktop-class gaming computer squeezed into a semi-portable notebook profile. Combining a high-end Core i9 liquid-metal cooled CPU with a top-of-the-line laptop graphics processor, you can easily play any AAA title at maximum settings on the gorgeous 17-inch QHD 240Hz screen. It contains an authentic tactile mechanical keyboard with mechanical switches, custom per-key RGB backlighting, and dual high-speed fans with custom exhaust ports for zero performance thermal throttling.',
    features: [
      'High-Tier liquid metal thermal-paste cooling',
      '17" QHD (2560x1600) Ultra-Responsive 240Hz Gaming Display',
      'Tactile mechanical switches for fast actions',
      'Complete per-key customizable RGB backlighting system'
    ],
    specs: {
      'Screen': '17-inch IPS, QHD, 240Hz, G-Sync, 500 nits',
      'CPU': 'Intel Core i9-14900HX (24 Cores)',
      'GPU': 'NVIDIA RTX 4090 Mobile (16GB GDDR6)',
      'RAM': '32GB DDR5 5600MHz (Dual Channel)',
      'Storage': '2TB Gen4 PCIe RAID 0 NVMe SSD',
      'Cooling': 'Dual Liquid-Metal Fans + Vapor Chamber Technology'
    },
    badge: 'New',
    stock: 5
  },
  {
    id: 'p7',
    name: 'OmniView 34" Curved Monitor',
    slug: 'omniview-34-curved-monitor',
    price: 185000,
    originalPrice: 210000,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1551645121-d1034da75057?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551645121-d1034da75057?w=800&q=80'
    ],
    rating: 4.6,
    reviewsCount: 55,
    shortDescription: 'Stunning 34-inch ultrawide panoramic monitor with 1500R curvature and true-to-life color depth.',
    description: 'Transform your desktop desk into an executive command station with the OmniView 34" Curved Monitor. Featuring a beautiful 1500R curvature, it wraps around your peripheral field-of-view, reducing neck fatigue and creating immersive workflows. Running at a high 165Hz refresh rate with a wide 21:9 aspect ratio, it matches professional-grade colors while proving incredibly fluid for casual gaming after hours.',
    features: [
      '34" Panoramic 21:9 WQHD curved panel',
      'Deep 1500R Ergonomic Curve Wrap',
      'Fluid 165Hz Refresh Rate + 1ms response speed',
      'True 10-bit Color Depth with wide color reproduction'
    ],
    specs: {
      'Panel': 'VA Ultrawide 34-inch',
      'Resolution': '3440 x 1440 (WQHD)',
      'Refresh Rate': '165Hz',
      'Curvature': '1500R',
      'Inputs': '2x DisplayPort 1.4, 2x HDMI 2.0, USB Hub',
      'Brightness': '400 nits Peak'
    },
    stock: 10
  },
  {
    id: 'p8',
    name: 'Studio Workstation S-100',
    slug: 'studioworkstation-s100',
    price: 275000,
    originalPrice: 310000,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 42,
    shortDescription: 'High-performance compact workstation designed for sound engineers, videographers, and graphic designers.',
    description: 'Get commercial-grade computational power in an elegant, minimal desk tower with the Studio Workstation S-100. Built specifically for demanding creative professionals, this station runs heavy rendering applications, deep-learning models, or orchestral digital audio workstations with dead-silent operations. Encased in a beautifully brushed aluminum space gray desktop case with premium airflow ventilation.',
    features: [
      'Compact space-saving luxury design',
      'Silent operations under massive multi-threaded rendering workload',
      'Next-generation SSD read speeds up to 7400MB/s'
    ],
    specs: {
      'CPU': 'AMD Ryzen 9 7900 (12 Cores, 24 Threads)',
      'Graphics': 'RTX 4070 Ti Super 16GB',
      'RAM': '32GB DDR5 Expo Optimized',
      'Storage': '2TB high-speed Gen4 NVMe SSD',
      'Power': '750W 80+ Gold Fully Modular PSU'
    },
    stock: 6
  },

  // CATEGORY: audio (4 products)
  {
    id: 'p9',
    name: 'Sonar-X1 Noise Cancelling Headphones',
    slug: 'sonar-x1-headphones',
    price: 65000,
    originalPrice: 75000,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 312,
    shortDescription: 'Industry-leading Active Noise Cancellation (ANC) with custom titanium composite dynamic drivers, memory foam ear cups, and 45-hour battery.',
    description: 'Tune out the world and submerge yourself in beautiful, uncompromised music with the Sonar-X1 Active Noise Cancelling Headphones. Powered by our proprietary hybrid ANC algorithm, dual external-facing microphones capture ambient noises in real-time, matching and cancelling them with extreme precision. Custom-engineered 40mm titanium composite dynamic drivers deliver punchy bass, detailed mids, and sparkly high frequencies. The breathable memory foam earcups are wrapped in high-grade premium vegan leather, enabling pain-free listening for up to 45 hours on a single charge. If you find yourself running low, a quick 5-minute charge over USB-C provides 5 full hours of playback.',
    features: [
      'Hybrid Adaptive Active Noise Cancellation',
      '40mm Titanium-Plated Audiophile Drivers',
      'Ultra-Soft Memory Foam Protein Leather Cushioning',
      'Up to 45 Hours of continuous playback on a single charge',
      'Hi-Res Audio Wireless Certified LDAC codec support'
    ],
    specs: {
      'Driver Size': '40 mm Custom Dynamic',
      'Frequency Response': '4Hz - 40,000Hz (Wired)',
      'Impedance': '32 Ohms',
      'Bluetooth Version': 'Bluetooth 5.3 Multi-Point Connect',
      'Codec Support': 'LDAC, AAC, SBC',
      'Battery Life': '45 hours (ANC On) / 60 hours (ANC Off)'
    },
    badge: 'Best Seller',
    stock: 25
  },
  {
    id: 'p10',
    name: 'EchoBuds Studio Pro',
    slug: 'echobuds-studio-pro',
    price: 32000,
    originalPrice: 38000,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 184,
    shortDescription: 'Aesthetic, compact, water-resistant true-wireless earbuds with dual dynamic drivers, dynamic ear-venting, and intelligent touch gestures.',
    description: 'Immerse in your active daily workouts with the EchoBuds Studio Pro. Designed with a certified IPX7 sweat-resistant build, these earbuds stay locked snugly in your ears through intense workouts and heavy rain. Featuring true-wireless technology with multi-device Bluetooth syncing, switching seamlessly from laptop video conference calls to your mobile playlist happens in real-time. In-ear sensors automatically play/pause your media when the buds are inserted or removed.',
    features: [
      'Snug fit, sports-ergonomics styling',
      'IPX7 Sweat and Rain Resistance rating',
      'Deep dual-driver bass acoustics engine',
      'Fast wireless charging-enabled smart case'
    ],
    specs: {
      'Earbud Weight': '4.8g per bud',
      'ANC Depth': 'Up to 38dB Active cancellation',
      'Microphones': '3 Mic array with AI voice separation',
      'Battery Case': '30 additional hours of backup charge',
      'Waterproof': 'IPX7 Certified'
    },
    badge: 'Sale',
    stock: 40
  },
  {
    id: 'p11',
    name: 'AeroPulse Portable Speaker',
    slug: 'aeropulse-portable-speaker',
    price: 24000,
    originalPrice: 28000,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'
    ],
    rating: 4.5,
    reviewsCount: 95,
    shortDescription: '360-degree immersive room filling sound. Features a rugged military fabric, outdoor bass boost, and complete IP67 waterproof certification.',
    description: 'Take your sound on your wildest excursions. The AeroPulse Portable Speaker projects stunning, room-filling 360-degree acoustics with dual passive radiator bass thumpers. Completely waterproof and dust-proof with rugged fabric protection, it floats in water, making it the perfect sound system for dynamic pool-side get-togethers or outdoor mountain adventures.',
    features: [
      '360° Omnidirectional Room Acoustic dispersion',
      'IP67 Floatable, sand-proof, completely dust-resistant',
      '24-Hour massive single battery lifespan',
      'Party-Link sync with up to 100 speaker arrays'
    ],
    specs: {
      'Acoustic Power': '30W RMS Total output',
      'Wireless Range': 'Up to 30 meters / 100 feet',
      'Inputs': 'Bluetooth 5.2, Auxiliary 3.5mm input',
      'Battery': '7,800 mAh internal cell'
    },
    stock: 18
  },
  {
    id: 'p12',
    name: 'Acoustic SoundBar Cinema',
    slug: 'acoustic-soundbar-cinema',
    price: 85000,
    originalPrice: 95000,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 102,
    shortDescription: 'Unpack standard movie-theater acoustics at home. Complete Dolby Atmos Soundbar with wireless subwoofer.',
    description: 'Acoustic SoundBar Cinema transforms your living room TV setup into a premium entertainment theater. Leveraging multi-dimensional spatial audio, it bounces high frequencies off the ceiling to put you right in the center of the cinematic action. Featuring a dedicated vocal-enhancing audio mode, hearing subtle film dialogues has never been clearer.',
    features: [
      'True Dolby Atmos Spatial Surround Sound support',
      'High-Power Wireless Deep Subwoofer included in package',
      'HDMI eARC connector for lossless high-res audio transit'
    ],
    specs: {
      'Speaker Channels': '5.1.2 Spatial Soundbar Array',
      'Subwoofer Connection': 'Wireless, automatic pairing',
      'Ports': 'HDMI eARC, Optical Toslink, USB Media Reader',
      'Total System Power': '450W Max Output'
    },
    badge: 'Featured',
    stock: 11
  },

  // CATEGORY: wearables (4 products)
  {
    id: 'p13',
    name: 'Chronos SmartWatch Edition 4',
    slug: 'chronos-smartwatch-edition-4',
    price: 48000,
    originalPrice: 55000,
    category: 'wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 167,
    shortDescription: 'Stunning premium active smartwatch featuring an dual-frequency GPS tracker, real-time blood-oxygen sensor, and ceramic backplate.',
    description: 'Elevate your daily health routine and look professional while doing so. The Chronos SmartWatch Edition 4 features a luxury brushed aerospace steel case and high-intensity ceramic backplate. The always-on Sapphire Glass display is completely scratch-resistant, packing clear legibility even under direct afternoon sunlight. Tracks over 100 sports activities, continuous optical heart rate data, blood oxygen saturation, and detailed deep-sleep analysis charts with long 14-day battery runtimes.',
    features: [
      'Premium Sapphire Glass Always-On AMOLED Touchscreen',
      'High-Precision Dual-Frequency Multi-Satellite GPS Tracker',
      'ECG Heart Rate and SpO2 Blood Saturation Diagnostics',
      'Up to 14 Days of Standard Use Battery performance'
    ],
    specs: {
      'Case Size': '44mm Aerospace Steel Case',
      'Display': '1.43-inch Always-On AMOLED, 466 x 466 px',
      'Waterproof': '50 meters / 5 ATM Certified',
      'Internal Sensors': 'Barometer, Gyroscope, Optical Heart, SpO2, Temperature',
      'Compatibility': 'iOS and Android app sync'
    },
    badge: 'Featured',
    stock: 22
  },
  {
    id: 'p14',
    name: 'Aura Fitness Ring',
    slug: 'aura-fitness-ring',
    price: 38000,
    originalPrice: 42000,
    category: 'wearables',
    image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&q=80'
    ],
    rating: 4.6,
    reviewsCount: 88,
    shortDescription: 'Ultra-light medical-grade titanium fitness smart ring. Monitor your sleep, stress levels, and recovery without screens.',
    description: 'Ditch the glowing watch and track your wellness metrics invisibly. Aura Fitness Ring wraps your finger in a premium hypoallergenic medical titanium band, recording continuous biometric feedback straight to your phone. Weighing less than 3 grams, it sits comfortably during workouts and sleep tracking, providing personalized sleep recovery suggestions.',
    features: [
      'Premium medical-grade titanium shell weighing only 2.6g',
      'Screenless design for distraction-free wellness tracking',
      '7 days of battery tracking on a single dynamic wireless charge'
    ],
    specs: {
      'Sizes Available': 'US Size 7, 8, 9, 10, 11, 12',
      'Thickness': '2.5 mm sleek profile',
      'Waterproof': '100m / 10 ATM dive-ready design',
      'Connectivity': 'Bluetooth Low Energy'
    },
    badge: 'New',
    stock: 15
  },
  {
    id: 'p15',
    name: 'Apex Active Band X',
    slug: 'apex-active-band-x',
    price: 18000,
    originalPrice: 22000,
    category: 'wearables',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80'
    ],
    rating: 4.4,
    reviewsCount: 140,
    shortDescription: 'Super-lightweight sleek fitness tracker with a vivid curved screen, automatic workout detection, and multi-week battery.',
    description: 'Designed for the active runner. The Apex Active Band X wraps around your wrist in a lightweight, sweat-permeable elastomer loop. Automatically detecting physical exercises, from swimming to elliptical sessions, and displaying heart zones clearly on its curved touchscreen.',
    features: [
      'Ultra-compact 0.95" curved touchscreen panel',
      'Up to 21 Days of verified stand-by battery runtimes',
      'Auto-Exercise detection for swimming and dynamic workouts'
    ],
    specs: {
      'Weight': '18 grams with band',
      'Display': 'Curved OLED high-contrast touchscreen',
      'Heart Rate': 'Real-time 24/7 continuous optical tracker',
      'Charging': 'Magnetic quick-snap USB dock'
    },
    stock: 45
  },
  {
    id: 'p16',
    name: 'Voyager VR headset Elite',
    slug: 'voyager-vr-headset-elite',
    price: 165000,
    originalPrice: 195000,
    category: 'wearables',
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 38,
    shortDescription: 'Next-generation virtual and augmented reality standalone headset with dual 4K micro-OLED displays and eye-tracking.',
    description: 'Redefine reality. Voyager VR Headset Elite integrates professional-grade micro-OLED 4K screens to display ultra-realistic workspaces or immersive gaming fields. Outfitted with advanced hand tracking gestures, eye tracking cameras, and dynamic spatial audio speaker bands.',
    features: [
      'Dual 4K micro-OLED displays providing 120 FPS high-refresh gaming',
      'Intelligent hand gesture and precision eye-tracking interface',
      'Seamless AR-to-VR passthrough toggle switch'
    ],
    specs: {
      'Display Resolution': '3840 x 2160 per eye',
      'Refresh Rate': '90Hz / 120Hz optional support',
      'Processor': 'Octa-Core VR Dedicated Silicon',
      'Weight': '420 grams balanced premium straps'
    },
    badge: 'New',
    stock: 5
  },

  // CATEGORY: cameras (4 products)
  {
    id: 'p17',
    name: 'Lumix Alpha Mirrorless Camera',
    slug: 'lumix-alpha-mirrorless-camera',
    price: 295000,
    originalPrice: 320000,
    category: 'cameras',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
      'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 154,
    shortDescription: 'High-end 33MP Full-Frame mirrorless camera with AI-based real-time subject tracking, 4K 60p video, and 5-axis body stabilization.',
    description: 'Capture professional cinematic pictures or high-bitrate video footage with ease. The Lumix Alpha Mirrorless Camera features a customized 33-megapixel full-frame sensor designed to perform beautifully under ultra-low light environments. Integrated with specialized AI-powered real-time tracking, it continuously focuses on human eyes, dynamic animal movements, or fast-moving sports cars. Body-stabilized mechanics eliminate hand jitters, ensuring crisp, slow-shutter handheld portraits.',
    features: [
      '33 Megapixel Full-Frame Ultra-Clean Sensor',
      'AI Real-Time autofocus eye/subject-tracking',
      'Dazzling 4K 60p uncropped cinematic video capture',
      'In-Body 5-Axis active image stabilization hardware'
    ],
    specs: {
      'Sensor Type': 'Full-Frame CMOS (35.6 x 23.8mm)',
      'Megapixels': '33.0 effective MP',
      'ISO Sensitivity': '50 - 102,400 extended range',
      'Video Format': 'XAVC S / H.265, 10-bit 4:2:2 depth',
      'Viewfinder': '3.68 million-dot electronic viewfinder OLED',
      'Card Slots': 'Dual slot (SD UHS-II / CFexpress Type A)'
    },
    badge: 'Best Seller',
    stock: 8
  },
  {
    id: 'p18',
    name: 'GoPro Action Quest 4K',
    slug: 'gopro-action-quest-4k',
    price: 85000,
    originalPrice: 95000,
    category: 'cameras',
    image: 'https://images.unsplash.com/photo-1565849904461-09a285025dd6?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565849904461-09a285025dd6?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 112,
    shortDescription: 'Ultra-durable action camera featuring dynamic Horizon Stabilization, 4K/120fps recording, and waterproof body up to 18 meters.',
    description: 'Record your most heart-pounding adventures with absolute stability. The GoPro Action Quest captures breathtaking 4K action videos at high 120 FPS framerates, slowing down action beautifully. Its dynamic Horizon Steady algorithm ensures your recordings stay perfectly level even during high-G flips or heavy bicycle turns.',
    features: [
      'Ultra-high 4K/120fps and 5.3K/60fps video depth',
      'Advanced 360° Horizon Lock active stabilization',
      'Heavy rugged waterproof outer body up to 18m without case'
    ],
    specs: {
      'Sensor': '1/1.9-inch CMOS high-density',
      'Max Photo': '27 Megapixels',
      'Battery': '1,720 mAh cold-weather optimized cell',
      'Wireless': 'WiFi 6 + Bluetooth Smart transfer'
    },
    badge: 'Sale',
    stock: 20
  },
  {
    id: 'p19',
    name: 'CineLens Prime 50mm f/1.2',
    slug: 'cinelens-prime-50mm-f12',
    price: 145000,
    originalPrice: 165000,
    category: 'cameras',
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 46,
    shortDescription: 'Ultimate portrait prime lens. Breathtaking f/1.2 ultra-wide aperture creates buttery smooth background bokeh.',
    description: 'Take stunning portraits with cinematic separation. The CineLens Prime features a wide f/1.2 aperture, drawing incredible light for night photography and rendering backgrounds into creamy bokeh while keeping details sharp.',
    features: [
      'Ultra-bright f/1.2 maximum light collection',
      'Nano-crystal coating to eliminate flares and ghosting',
      'Dust and moisture-proof outer focus rings'
    ],
    specs: {
      'Focal Length': '50mm standard perspective',
      'Aperture': 'f/1.2 - f/16 precision blades',
      'Filter Thread': '82 mm front diameter',
      'Weight': '778 grams solid brass components'
    },
    stock: 12
  },
  {
    id: 'p20',
    name: 'Apex Drone Hawk Eye',
    slug: 'apex-drone-hawk-eye',
    price: 245000,
    originalPrice: 275000,
    category: 'cameras',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 61,
    shortDescription: 'Foldable professional drone with 4K HDR camera, 3-axis mechanical gimbal, 45 minutes flight time, and omnidirectional obstacle sensing.',
    description: 'Fly with absolute confidence. The Hawk Eye Drone features omnidirectional laser radars to detect and automatically dodge obstacles in real-time, mapping dynamic flight lines in strong wind conditions.',
    features: [
      '4K HDR HDR video capturing at 60 frames per second',
      '45 Minutes extensive continuous flight battery capacity',
      'Smart Return-to-Home failsafe GPS autopilot system'
    ],
    specs: {
      'Weight': '249 grams (No registry required in many zones)',
      'Max Speed': '19 m/s (Sport mode)',
      'Flight Range': 'Up to 15 kilometers HD Video feed',
      'Sensor': '1/1.3-inch CMOS high-dynamic range'
    },
    badge: 'Featured',
    stock: 7
  },

  // CATEGORY: smarthome (4 products)
  {
    id: 'p21',
    name: 'KeyForge Mechanical Keyboard',
    slug: 'keyforge-mechanical-keyboard',
    price: 15000,
    originalPrice: 18000,
    category: 'smarthome',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 340,
    shortDescription: 'Luxury CNC aluminum 75% hot-swappable mechanical keyboard. Outfitted with lubed linear switches and double-shot PBT keycaps.',
    description: 'A custom mechanical keyboard typing sensation straight out of the box. Engineered with a weighted CNC-milled structural aluminum casing, it produces a thick, clean acoustic sound signature with gasket mounting sheets. Hot-swappable sockets let you replace switches without soldering iron access, preloaded with buttery smooth lubed linear switches for comfortable multi-hour coding or gaming.',
    features: [
      'Premium Custom Weighted CNC Anodized Aluminum Shell',
      'Hot-Swappable 5-Pin Switch sockets for easy customizations',
      'Gasket Mounted Design with 3 layers of acoustic dampening foam',
      'Vivid customizable South-facing RGB backlights'
    ],
    specs: {
      'Form Factor': '75% Compact layout, 82 keys',
      'Chassis Material': '6063 Grade CNC Aluminium',
      'Switches': 'Linear silent pre-lubricated (45g force)',
      'Keycaps': 'Cherry Profile Double-Shot PBT',
      'Connection': 'Tri-Mode (USB-C, 2.4Ghz Wireless, Bluetooth 5.1)'
    },
    badge: 'Best Seller',
    stock: 50
  },
  {
    id: 'p22',
    name: 'Aura Smart Hub Assistant',
    slug: 'aura-smart-hub-assistant',
    price: 12000,
    originalPrice: 15000,
    category: 'smarthome',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80'
    ],
    rating: 4.5,
    reviewsCount: 204,
    shortDescription: 'Connect and govern your smart lights, smart locks, and thermostats with beautiful visual display and voice control.',
    description: 'Your central home terminal. The Aura Smart Hub features a responsive touchscreen panel that automatically discovers smart appliances, allowing you to orchestrate custom routines.',
    features: [
      'High contrast 7" dashboard touchscreen UI',
      'Hands-free voice recognition with built-in voice companion',
      'Secure encryption standards for home privacy protection'
    ],
    specs: {
      'Display': '7-inch Touchscreen IPS Display',
      'Speakers': 'Dual 15W high-mid acoustic drivers',
      'IoT protocols': 'Matter, Zigbee, Thread, WiFi, Bluetooth',
      'Camera': '5MP video calling camera with physical cover'
    },
    stock: 35
  },
  {
    id: 'p23',
    name: 'VoltSpeed Portable SSD 2TB',
    slug: 'voltspeed-portable-ssd-2tb',
    price: 28000,
    originalPrice: 35000,
    category: 'smarthome',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 158,
    shortDescription: 'Blazing fast external storage. Reaches up to 2000MB/s speeds wrapped in a rugged shock-absorbent armor shell.',
    description: 'Back up large files in seconds. VoltSpeed Portable SSD uses high-speed NVMe protocols, copying raw 4K videos or heavy photography libraries instantly. Wrapped in a dust and drop-proof design.',
    features: [
      'Ultra-fast USB 3.2 Gen 2x2 read speeds up to 2000MB/s',
      'Certified shock-absorbent shell surviving 3-meter drops',
      'AES 256-bit hardware file encryption security software'
    ],
    specs: {
      'Capacity': '2,000 GB (2 Terabytes)',
      'Interface': 'USB Type-C port',
      'Speed': 'Up to 2000 MB/s Sequential Read/Write',
      'Dimensions': '85 x 57 x 12 mm sleek pocket size'
    },
    badge: 'Sale',
    stock: 40
  },
  {
    id: 'p24',
    name: 'Sentry Smart Thermostat Pro',
    slug: 'sentry-smart-thermostat-pro',
    price: 45000,
    originalPrice: 52000,
    category: 'smarthome',
    image: 'https://images.unsplash.com/photo-1569429593410-b4a8932b2390?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1569429593410-b4a8932b2390?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 71,
    shortDescription: 'Intelligent climate governor. Learns your home temperature habits to save up to 20% on energy bills annually.',
    description: 'The smart way to manage your indoor environment. Sentry Smart Thermostat analyzes your presence and habits, automatically dialing down heating when you are away and cooling the home before you step through the door.',
    features: [
      'Smart climate scheduling optimizing electricity consumption',
      'Remote temperature adjustment via phone app anywhere',
      'Gorgeous minimal rounded glass design'
    ],
    specs: {
      'Screen': 'Circular Color LCD, mirror polish',
      'Power': 'C-wire or included Power Extender Kit',
      'Sensors': 'Proximity, Ambient Light, Humidity, Temperature',
      'Integrations': 'Alexa, Google Assistant, Apple HomeKit'
    },
    stock: 15
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Zainab Ahmed',
    rating: 5,
    comment: 'Absolutely stunning design and performance. Delivery in Karachi was incredibly fast (just 2 days). The battery on the AeroBook Pro laptop literally does not die! Highly recommend this premium store!',
    date: 'July 10, 2026'
  },
  {
    id: 'r2',
    userName: 'Hamza Malik',
    rating: 5,
    comment: 'The custom KeyForge keyboard is the best typing experience I have ever had. The Gasket mount sound is so clean and creamy! ElectroStore customer service answered all my questions within minutes.',
    date: 'July 05, 2026'
  },
  {
    id: 'r3',
    userName: 'Ayesha Khan',
    rating: 4,
    comment: 'Purchased the Sonar-X1 headphones. Active Noise Cancelling is top tier, blocking out background road noise perfectly. Audio profile is rich, though the bass is slightly heavy by default, easily adjusted with equalizer.',
    date: 'June 28, 2026'
  },
  {
    id: 'r4',
    userName: 'Daniyal Mirza',
    rating: 5,
    comment: 'The Apex Phone 15 Pro Max is an absolute beast! Truly premium build, Titanium feels amazing in the hand. High-refresh rate scrolling is buttery smooth, and the cameras take professional grade photos.',
    date: 'June 22, 2026'
  }
];
