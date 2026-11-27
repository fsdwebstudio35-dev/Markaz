
export interface ShopProduct {
  id: string;
  image: string;
  title: string;
  price: string;
  rating: string;
  badge?: string;
}

export interface ShopCategory {
  slug: string;
  image: string;
  name: string;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  {
    "slug": "Cosmetics",
    "image": "/shop-images/shop_img_1.jpg",
    "name": ""
  },
  {
    "slug": "Cosmetics",
    "image": "/shop-images/shop_img_6.webp",
    "name": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-sparkles\" aria-hidden=\"true\"><path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"></path><path d=\"M20 3v4\"></path><path d=\"M22 5h-4\"></path><path d=\"M4 17v2\"></path><path d=\"M5 18H3\"></path></svg>"
  },
  {
    "slug": "Jewellery",
    "image": "/shop-images/shop_img_37.jpg",
    "name": ""
  },
  {
    "slug": "Cosmetics",
    "image": "/shop-images/shop_img_40.jpg",
    "name": "Shop now"
  },
  {
    "slug": "Jewellery",
    "image": "/shop-images/shop_img_41.jpg",
    "name": "Shop now"
  },
  {
    "slug": "Shoes",
    "image": "/shop-images/shop_img_42.jpg",
    "name": "Shop now"
  },
  {
    "slug": "Electronics",
    "image": "/shop-images/shop_img_43.jpg",
    "name": "Shop now"
  }
];

export const ALL_SHOP_PRODUCTS: ShopProduct[] = [
  {
    "id": "disney-stitch-plush-toy-ice-cream-theme-pink-blue/676625",
    "image": "/shop-images/shop_img_47.webp",
    "title": "Disney Stitch Plush Toy Ice Cream Theme Pink Blue",
    "price": "PKR 1,457",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "men-black-printed-cotton-tracksuit-set-summer/680878",
    "image": "/shop-images/shop_img_48.webp",
    "title": "Men Black Printed Cotton Tracksuit Set Summer",
    "price": "PKR 896",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "m-padded-back-cross-top-bra-khaki-spandex-a-b-c-cup/718916",
    "image": "/shop-images/shop_img_49.webp",
    "title": "M Padded Back Cross Top Bra Khaki Spandex A B C Cup",
    "price": "PKR 1,771",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "bluetooth-smart-glasses-with-touch-control/100000031",
    "image": "/shop-images/shop_img_50.webp",
    "title": "Bluetooth Smart Glasses with Touch Control",
    "price": "PKR 2,042",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "solar-portable-power-bank-with-compass/100000049",
    "image": "/shop-images/shop_img_51.webp",
    "title": "Solar Portable Power Bank with Compass",
    "price": "PKR 3,118",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "amora-swiss-mens-chronograph-watch-black-stainless/100000058",
    "image": "/shop-images/shop_img_52.webp",
    "title": "Amora Swiss Men&#x27;s Chronograph Watch Black Stainless",
    "price": "PKR 2,041",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "high-end-rhinestone-shallow-mouth-flats-for-women-elegant-2025-autumn-new-versatile-square-toe-flat-loafers/100000091",
    "image": "/shop-images/shop_img_53.webp",
    "title": "High-End Rhinestone Shallow Mouth Flats for Women, Elegant 2025 Autumn New Versatile Square Toe Flat Loafers",
    "price": "PKR 6,231",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "production-and-sales-of-small-chest-thickened-chest-patch-5cm-thick-invisible-bra-flat-chest-large-silicone-chest-patch-bridal-wedding-dress-breast-patch/100000098",
    "image": "/shop-images/shop_img_54.webp",
    "title": "Production and sales of small chest thickened chest patch 5CM thick invisible bra flat chest large silicone chest patch bridal wedding dress breast patch",
    "price": "PKR 1,211",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "mens-black-wash-wear-plain-suit-with-wool-shawl/665687",
    "image": "/shop-images/shop_img_55.webp",
    "title": "Men&#x27;s Black Wash &amp; Wear Plain Suit with Wool Shawl",
    "price": "PKR 2,910",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "premium-quality-blue-suit-with-wool-shawl-for-winter-formal-wear/665688",
    "image": "/shop-images/shop_img_56.webp",
    "title": "Premium Quality Blue Suit with Wool Shawl for Winter Formal Wear",
    "price": "PKR 2,910",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "maroon-wash-wear-mens-suit-with-wool-shawl/665689",
    "image": "/shop-images/shop_img_162.webp",
    "title": "Maroon Wash &amp; Wear Men&#x27;s Suit with Wool Shawl",
    "price": "PKR 2,910",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "transparent-music-headset-with-digital-display/726562",
    "image": "/shop-images/shop_img_58.webp",
    "title": "Transparent Music Headset with Digital Display",
    "price": "PKR 1,220",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "luxury-iced-out-diamond-watches/761997",
    "image": "/shop-images/shop_img_59.webp",
    "title": "Luxury Iced Out Diamond Watches",
    "price": "PKR 3,589",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "zalvion-crystal-time-watch/783482",
    "image": "/shop-images/shop_img_60.webp",
    "title": "Zalvion Crystal time watch",
    "price": "PKR 3,069",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "golden-rounded-with-blue-felted-glass-white-dial/783549",
    "image": "/shop-images/shop_img_61.webp",
    "title": "Golden rounded with blue felted glass ( white Dial )",
    "price": "PKR 1,569",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "rado-f-564-luxury-mens-stainless-gold-silver-dial/783748",
    "image": "/shop-images/shop_img_62.webp",
    "title": "RADO F-564 Luxury Men&#x27;s Stainless  – Gold &amp; Silver Dial",
    "price": "PKR 2,370",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "rukh-u2a-embroidered-premium-lawn-suit-4-pcs-set/733725",
    "image": "/shop-images/shop_img_63.webp",
    "title": "Rukh - U2A Embroidered Premium Lawn Suit - 4 Pcs Set",
    "price": "PKR 14,019",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "simt-u3b-maroon-embroidered-lawn-suit-for-women-3-pcs-set/733736",
    "image": "/shop-images/shop_img_64.webp",
    "title": "Simt - U3B Maroon Embroidered Lawn Suit for Women - 3 Pcs Set",
    "price": "PKR 11,019",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-womens-stitched-cotton-embroidered-suit/754594",
    "image": "/shop-images/shop_img_65.webp",
    "title": "3 Pcs Women&#x27;s Stitched Cotton Embroidered Suit",
    "price": "PKR 4,050",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "elegant-maroon-3-pcs-womens-stitched-linen-suit-with-embroidered-detail/757702",
    "image": "/shop-images/shop_img_67.webp",
    "title": "Elegant Maroon 3 Pcs Women&#x27;s Stitched Linen Suit with Embroidered Detail",
    "price": "PKR 4,145",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "stunning-womens-stitched-linen-suit-set-3-pcs-with-embroidered-design/757707",
    "image": "/shop-images/shop_img_68.webp",
    "title": "Stunning Women&#x27;s Stitched Linen Suit Set - 3 Pcs with Embroidered Design",
    "price": "PKR 4,520",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "stylish-womens-stitched-suit-printed-2-pcs-shirt-and-trouser-set/757774",
    "image": "/shop-images/shop_img_69.webp",
    "title": "Stylish Women&#x27;s Stitched Suit - Printed 2 Pcs Shirt and Trouser Set",
    "price": "PKR 2,420",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "trendy-womens-stitched-suit-2-pcs-printed-shirt-and-trouser-set/757776",
    "image": "/shop-images/shop_img_70.webp",
    "title": "Trendy Women&#x27;s Stitched Suit - 2 Pcs Printed Shirt and Trouser Set",
    "price": "PKR 2,420",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "4-in-1-makeup-kit-for-pakistani-brides-daily-wear/555838",
    "image": "/shop-images/shop_img_71.jpeg",
    "title": "4-in-1 Makeup Kit for Pakistani Brides Daily Wear",
    "price": "PKR 2,000",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "4-in-1-makeup-set-for-pakistani-weather/555835",
    "image": "/shop-images/shop_img_72.jpeg",
    "title": "4-in-1 Makeup Set for Pakistani Weather",
    "price": "PKR 1,890",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "kashes-4-in-1-makeup-set-for-pakistani-skin/555836",
    "image": "/shop-images/shop_img_73.jpeg",
    "title": "Kashe&#x27;s 4-in-1 Makeup Set for Pakistani Skin",
    "price": "PKR 2,000",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "19-in-1-makeup-deal/751509",
    "image": "/shop-images/shop_img_163.webp",
    "title": "19 in 1 Makeup Deal",
    "price": "PKR 2,369",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "14-in-1-makeup-set-for-pakistani-skin-weather/445524",
    "image": "/shop-images/shop_img_75.jpeg",
    "title": "14-in-1 Makeup Set for Pakistani Skin &amp; Weather",
    "price": "PKR 1,950",
    "rating": "4.1",
    "badge": "-30%"
  },
  {
    "id": "5-in-1-skincare-bundle/752339",
    "image": "/shop-images/shop_img_76.webp",
    "title": "5 in 1 Skincare Bundle",
    "price": "PKR 1,969",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "14-in-1-makeup-set-for-flawless-look-in-pakistan/445525",
    "image": "/shop-images/shop_img_77.jpeg",
    "title": "14 in 1 Makeup Set for Flawless Look in Pakistan",
    "price": "PKR 1,580",
    "rating": "4.4",
    "badge": "-30%"
  },
  {
    "id": "10-in-1-makeup-set-for-pakistani-skin-weather/447873",
    "image": "/shop-images/shop_img_78.jpeg",
    "title": "10 in 1 Makeup Set for Pakistani Skin &amp; Weather",
    "price": "PKR 1,320",
    "rating": "3.9",
    "badge": "-30%"
  },
  {
    "id": "4-pcs-net-comfortable-lingerie-set-transparent-nighty/773364",
    "image": "/shop-images/shop_img_79.webp",
    "title": "4 Pcs Net Comfortable Lingerie Set / Transparent Nighty",
    "price": "PKR 1,870",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "baby-head-support-pillow/733650",
    "image": "/shop-images/shop_img_80.webp",
    "title": "Baby Head Support Pillow",
    "price": "PKR 660",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "resistance-band-set-for-home-workout-pakistan/652138",
    "image": "/shop-images/shop_img_81.webp",
    "title": "Resistance Band Set for Home Workout Pakistan",
    "price": "PKR 1,369",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "black-striped-3-piece-kurta-set-for-women/668828",
    "image": "/shop-images/shop_img_82.webp",
    "title": "Black Striped 3-Piece Kurta Set for Women",
    "price": "PKR 1,520",
    "rating": "4.4",
    "badge": "-30%"
  },
  {
    "id": "men-printed-micro-interlock-track-suit-white/725259",
    "image": "/shop-images/shop_img_83.webp",
    "title": "Men Printed Micro Interlock Track Suit White",
    "price": "PKR 933",
    "rating": "4.5",
    "badge": "-30%"
  },
  {
    "id": "boy-fleece-printed-tracksuit-blue-1-12-years/489124",
    "image": "/shop-images/shop_img_84.jpg",
    "title": "Boy Fleece Printed Tracksuit Blue 1-12 Years",
    "price": "PKR 1,270",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "men-wool-shawl-white-decorative-border-winter-warm/478478",
    "image": "/shop-images/shop_img_85.jpg",
    "title": "Men Wool Shawl White Decorative Border Winter Warm",
    "price": "PKR 1,270",
    "rating": "4.5",
    "badge": "-30%"
  },
  {
    "id": "3d-islamic-wooden-wall-clock-black-modern-design/464059",
    "image": "/shop-images/shop_img_86.jpg",
    "title": "3D Islamic Wooden Wall Clock Black Modern Design",
    "price": "PKR 769",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "red-velvet-jacquard-double-bed-set-4-pcs/723872",
    "image": "/shop-images/shop_img_87.webp",
    "title": "Red Velvet Jacquard Double Bed Set 4 Pcs",
    "price": "PKR 3,869",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "4-pc-velvet-floral-bedsheet-set-black-gold/728355",
    "image": "/shop-images/shop_img_88.webp",
    "title": "4 Pc Velvet Floral Bedsheet Set Black Gold",
    "price": "PKR 3,769",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "purple-velvet-jacquard-4pc-bedsheet-set-double-bed/721101",
    "image": "/shop-images/shop_img_89.webp",
    "title": "Purple Velvet Jacquard 4Pc Bedsheet Set Double Bed",
    "price": "PKR 3,769",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "tea-color-star-pattern-cotton-quilted-bed-set-with-4-pillows/721100",
    "image": "/shop-images/shop_img_90.webp",
    "title": "Tea Color Star Pattern Cotton Quilted Bed Set with 4 Pillows",
    "price": "PKR 3,769",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "exclusive-4-pcs-velvet-jacquard-embroidered-double-bedsheet/733808",
    "image": "/shop-images/shop_img_91.webp",
    "title": "Exclusive 4 Pcs Velvet Jacquard Embroidered Double Bedsheet",
    "price": "PKR 3,750",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "kashees-creamy-texture-high-pigmented-lip-pencils-6-pcs/750895",
    "image": "/shop-images/shop_img_92.webp",
    "title": "Kashees Creamy Texture High Pigmented Lip Pencils,6 Pcs",
    "price": "PKR 920",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "flormar-12-pcs-matte-lip-pencils-bold-long-lasting/615847",
    "image": "/shop-images/shop_img_93.webp",
    "title": "Flormar 12 Pcs Matte Lip Pencils Bold Long Lasting",
    "price": "PKR 1,020",
    "rating": "4.5",
    "badge": "-30%"
  },
  {
    "id": "6-pcs-high-pigment-lip-set-bold-long-lasting/593367",
    "image": "/shop-images/shop_img_94.jpeg",
    "title": "6 Pcs High Pigment Lip Set Bold Long Lasting",
    "price": "PKR 2,140",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "bari-manzil-ka-musafir-urdu-self-help-book-by-qasim-ali-shah/265568",
    "image": "/shop-images/shop_img_95.jpg",
    "title": "Bari Manzil Ka Musafir Urdu Self-Help Book by Qasim Ali Shah",
    "price": "PKR 735",
    "rating": "4.9",
    "badge": "Top pick"
  },
  {
    "id": "khuda-tak-urdu-novel-by-muhammad-nasir-iftekhar/280829",
    "image": "/shop-images/shop_img_96.jpg",
    "title": "Khuda Tak Urdu Novel by Muhammad Nasir Iftekhar",
    "price": "PKR 748",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "raja-gidh-by-bano-qudsia-urdu-novel-yellow-cover/280840",
    "image": "/shop-images/shop_img_97.jpg",
    "title": "Raja Gidh by Bano Qudsia Urdu Novel Yellow Cover",
    "price": "PKR 784",
    "rating": "4.4",
    "badge": "-30%"
  },
  {
    "id": "urdu-novel-yaaram-by-sumaira-hameed-blue-gold-cover/280863",
    "image": "/shop-images/shop_img_98.jpg",
    "title": "Urdu Novel Yaaram by Sumaira Hameed Blue Gold Cover",
    "price": "PKR 885",
    "rating": "4.1",
    "badge": "-30%"
  },
  {
    "id": "urdu-novel-aag-ka-darya-a5-paperback/404090",
    "image": "/shop-images/shop_img_99.png",
    "title": "Urdu Novel Aag Ka Darya A5 Paperback",
    "price": "PKR 1,083",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "sun-tzu-art-of-war-english-novel-a5-paperback/404640",
    "image": "/shop-images/shop_img_100.jpg",
    "title": "Sun Tzu Art of War English Novel A5 Paperback",
    "price": "PKR 403",
    "rating": "4.3",
    "badge": "-30%"
  },
  {
    "id": "urdu-adab-ki-mukhtasar-tareen-tarikh-2010-tak-book/404784",
    "image": "/shop-images/shop_img_101.jpg",
    "title": "Urdu Adab Ki Mukhtasar Tareen Tarikh 2010 Tak Book",
    "price": "PKR 1,269",
    "rating": "4.1",
    "badge": "-30%"
  },
  {
    "id": "verity-by-colleen-hoover-a5-novel-golden-cover/404797",
    "image": "/shop-images/shop_img_102.jpg",
    "title": "Verity by Colleen Hoover A5 Novel Golden Cover",
    "price": "PKR 343",
    "rating": "4.9",
    "badge": "-30%"
  },
  {
    "id": "abstract-art-flower-wall-decor/785576",
    "image": "/shop-images/shop_img_167.webp",
    "title": "Abstract Art Flower Wall Decor",
    "price": "PKR 800",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "flower-design-wall-frame/785575",
    "image": "/shop-images/shop_img_168.webp",
    "title": "Flower Design Wall Frame",
    "price": "PKR 349",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "premium-zafrani-glowing-cream-500g/785573",
    "image": "/shop-images/shop_img_169.webp",
    "title": "Premium Zafrani Glowing Cream 500g",
    "price": "PKR 599",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "7-days-ginger-hair-oil/785572",
    "image": "/shop-images/shop_img_170.webp",
    "title": "7 Days Ginger Hair Oil",
    "price": "PKR 549",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "fabric-elegant-polished-office-loafers/785570",
    "image": "/shop-images/shop_img_171.webp",
    "title": "Fabric Elegant Polished Office Loafers",
    "price": "PKR 1,799",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "leather-casual-joggers/785569",
    "image": "/shop-images/shop_img_172.webp",
    "title": "Leather Casual Joggers",
    "price": "PKR 2,299",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "fabric-casual-joggers/785568",
    "image": "/shop-images/shop_img_173.webp",
    "title": "Fabric Casual Joggers",
    "price": "PKR 2,298",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "leather-classic-formal-leather-bowling-shoes/785567",
    "image": "/shop-images/shop_img_174.webp",
    "title": "Leather Classic Formal Leather Bowling Shoes",
    "price": "PKR 1,999",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "mustard-digital-print-3pcs-lawn-suit-with-embroidery/700194",
    "image": "/shop-images/shop_img_111.webp",
    "title": "Mustard Digital Print 3Pcs Lawn Suit with Embroidery",
    "price": "PKR 3,719",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "3-pcs-womens-stitched-lawn-embroidered-suit/742154",
    "image": "/shop-images/shop_img_112.webp",
    "title": "3 Pcs Women&#x27;s Stitched Lawn Embroidered Suit",
    "price": "PKR 5,670",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-womens-stitched-lawn-embroidered-suit/741532",
    "image": "/shop-images/shop_img_113.webp",
    "title": "3 Pcs Women&#x27;s Stitched Lawn Embroidered Suit",
    "price": "PKR 5,670",
    "rating": "3.0",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-womens-stitched-lawn-embroidered-suit/741550",
    "image": "/shop-images/shop_img_114.webp",
    "title": "3 Pcs Women&#x27;s Stitched Lawn Embroidered Suit",
    "price": "PKR 5,670",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "black-shamoz-silk-3-piece-suit-with-golden-embroidery/707419",
    "image": "/shop-images/shop_img_115.webp",
    "title": "Black Shamoz Silk 3-Piece Suit with Golden Embroidery",
    "price": "PKR 2,820",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "blue-round-sequence-embroidered-3pcs-suit/707424",
    "image": "/shop-images/shop_img_116.webp",
    "title": "Blue Round Sequence Embroidered 3Pcs Suit",
    "price": "PKR 2,820",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-womens-unstitched-embroidered-suit/773850",
    "image": "/shop-images/shop_img_117.webp",
    "title": "3 Pcs Women&#x27;s Unstitched Embroidered Suit",
    "price": "PKR 4,070",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-womens-stitched-lawn-embroidered-suit/742151",
    "image": "/shop-images/shop_img_118.webp",
    "title": "3 Pcs Women&#x27;s Stitched Lawn Embroidered Suit",
    "price": "PKR 5,670",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-double-bedsheet-set-blue-green-floral-geometric/618423",
    "image": "/shop-images/shop_img_119.jpeg",
    "title": "Crystal Cotton Double Bedsheet Set Blue Green Floral Geometric",
    "price": "PKR 1,350",
    "rating": "4.5",
    "badge": "Top pick"
  },
  {
    "id": "crystal-cotton-floral-greek-key-bedsheet-set-double-size/618412",
    "image": "/shop-images/shop_img_120.jpeg",
    "title": "Crystal Cotton Floral Greek Key Bedsheet Set Double Size",
    "price": "PKR 1,350",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-printed-double-bedsheet-set-blue-leaf-pattern/618415",
    "image": "/shop-images/shop_img_121.jpeg",
    "title": "Crystal Cotton Printed Double Bedsheet Set Blue Leaf Pattern",
    "price": "PKR 1,350",
    "rating": "4.3",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-double-bedsheet-set-blue-floral-print/618388",
    "image": "/shop-images/shop_img_122.jpeg",
    "title": "Crystal Cotton Double Bedsheet Set Blue Floral Print",
    "price": "PKR 1,350",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-floral-bedsheet-set-red-double-bed/618409",
    "image": "/shop-images/shop_img_123.jpeg",
    "title": "Crystal Cotton Floral Bedsheet Set Red Double Bed",
    "price": "PKR 1,350",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-double-bedsheet-set-blue-beige-geometric-pattern/618391",
    "image": "/shop-images/shop_img_124.jpeg",
    "title": "Crystal Cotton Double Bedsheet Set Blue Beige Geometric Pattern",
    "price": "PKR 1,350",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-double-bedsheet-set-royal-blue-gold-floral/618386",
    "image": "/shop-images/shop_img_125.jpeg",
    "title": "Crystal Cotton Double Bedsheet Set Royal Blue Gold Floral",
    "price": "PKR 1,350",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "crystal-cotton-printed-double-bedsheet-set-multicolor/618421",
    "image": "/shop-images/shop_img_126.jpeg",
    "title": "Crystal Cotton Printed Double Bedsheet Set Multicolor",
    "price": "PKR 1,350",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "double-sided-fllip-mini-car/783058",
    "image": "/shop-images/shop_img_127.webp",
    "title": "Double Sided Fllip Mini Car",
    "price": "PKR 2,069",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "1-pc-1/785190",
    "image": "/shop-images/shop_img_128.webp",
    "title": "1 Pc 1",
    "price": "PKR 1,700",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "2-pcs-women-s-stitched-cotton-embroidered-suit/783381",
    "image": "/shop-images/shop_img_129.webp",
    "title": "2 Pcs Women’s Stitched Cotton Embroidered Suit",
    "price": "PKR 2,815",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "men-plus-size-black-cotton-padded-hoodie-jacket/100000151",
    "image": "/shop-images/shop_img_130.webp",
    "title": "Men Plus Size Black Cotton Padded Hoodie Jacket",
    "price": "PKR 2,781",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "5-in-1-customized-umrah-saving-box-golden-wood-design/784967",
    "image": "/shop-images/shop_img_131.webp",
    "title": "5 in 1 Customized Umrah Saving Box - Golden Wood Design",
    "price": "PKR 550",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "oversized-drop-shoulder-t-shirt-220-gsm-pc-fabric/785010",
    "image": "/shop-images/shop_img_132.webp",
    "title": "Oversized Drop Shoulder T-Shirt - 220 GSM PC Fabric",
    "price": "PKR 1,549",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "men-navy-knitted-polo-shirt-loose-fit-autumn/100000125",
    "image": "/shop-images/shop_img_133.webp",
    "title": "Men Navy Knitted Polo Shirt Loose Fit Autumn",
    "price": "PKR 3,200",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "bamboo-embroidered-prayer-mat/781755",
    "image": "/shop-images/shop_img_134.webp",
    "title": "Bamboo Embroidered Prayer Mat",
    "price": "PKR 1,069",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "golden-pearl-beauty-cream-30g-whitening-moisturizer/427212",
    "image": "/shop-images/shop_img_135.jpg",
    "title": "Golden Pearl Beauty Cream 30g Whitening Moisturizer",
    "price": "PKR 490",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "mens-watch-premium-quality/779582",
    "image": "/shop-images/shop_img_136.webp",
    "title": "Men&#x27;s Watch premium quality",
    "price": "PKR 520",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "artificial-red-earring-studs-for-women-hypoallergenic-lightweight-pack-of-12/257971",
    "image": "/shop-images/shop_img_137.jpeg",
    "title": "Artificial Red Earring Studs for Women, Hypoallergenic, Lightweight, Pack of 12",
    "price": "PKR 390",
    "rating": "4.9",
    "badge": "-30%"
  },
  {
    "id": "double-side-nano-tape-strong-adhesive-transparent/434105",
    "image": "/shop-images/shop_img_138.jpg",
    "title": "Double Side Nano Tape Strong Adhesive Transparent",
    "price": "PKR 449",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "black-square-drop-earrings-with-gold-accent-acrylic/82612",
    "image": "/shop-images/shop_img_139.jpeg",
    "title": "Black Square Drop Earrings with Gold Accent Acrylic",
    "price": "PKR 470",
    "rating": "520",
    "badge": "-30%"
  },
  {
    "id": "charles-professional-whitening-rice-face-wash-scrub-deep-cleansing-anti-aging-formula/762331",
    "image": "/shop-images/shop_img_140.webp",
    "title": "Charles Professional Whitening Rice Face Wash &amp; Scrub | Deep Cleansing &amp; Anti-Aging Formula",
    "price": "PKR 869",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "olive-aloe-vera-whitening-black-peel-off-mask-120g/237673",
    "image": "/shop-images/shop_img_141.jpeg",
    "title": "Olive &amp; Aloe Vera Whitening Black Peel-Off Mask 120g",
    "price": "PKR 470",
    "rating": "520",
    "badge": "-30%"
  },
  {
    "id": "glass-oil-spray-bottle-7-1-white-non-slip-grip/409131",
    "image": "/shop-images/shop_img_142.jpg",
    "title": "Glass Oil Spray Bottle 7.1&quot; White Non-Slip Grip",
    "price": "PKR 440",
    "rating": "4.7",
    "badge": "-30%"
  },
  {
    "id": "ameer-al-oud-original-eau-de-parfum-100ml-unisex-long-lasting/693056",
    "image": "/shop-images/shop_img_143.webp",
    "title": "Ameer Al Oud Original Eau De Parfum 100ml Unisex Long Lasting",
    "price": "PKR 1,070",
    "rating": "4.5",
    "badge": "Top pick"
  },
  {
    "id": "women-loose-long-sleeve-cotton-t-shirt-black-white-autumn-casual/649016",
    "image": "/shop-images/shop_img_144.webp",
    "title": "Women Loose Long Sleeve Cotton T-Shirt Black White Autumn Casual",
    "price": "PKR 1,660",
    "rating": "4.0",
    "badge": "-30%"
  },
  {
    "id": "1-pc-durability-car-covers/783684",
    "image": "/shop-images/shop_img_145.webp",
    "title": "1 Pc Durability Car Covers",
    "price": "PKR 2,220",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "mens-khaddar-textured-suit-salmon-winter/687762",
    "image": "/shop-images/shop_img_146.webp",
    "title": "Men&#x27;s Khaddar Textured Suit Salmon Winter",
    "price": "PKR 2,470",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "urapra-glycolic-acid-7-toning-solution-100ml/761245",
    "image": "/shop-images/shop_img_147.webp",
    "title": "Urapra Glycolic Acid 7% Toning Solution, 100ml",
    "price": "PKR 620",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "wooden-shapes-puzzle-kids-learning/83069",
    "image": "/shop-images/shop_img_148.jpeg",
    "title": "Wooden Shapes Puzzle Kids Learning",
    "price": "PKR 480",
    "rating": "510",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-cotton-salonica-printed-double-bedsheet/759215",
    "image": "/shop-images/shop_img_149.webp",
    "title": "3 Pcs Cotton Salonica Printed Double Bedsheet",
    "price": "PKR 1,519",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "orlaxy-glow-lip-cheek-tint-pinkish-long-lasting/410994",
    "image": "/shop-images/shop_img_150.jpeg",
    "title": "Orlaxy Glow Lip &amp; Cheek Tint Pinkish Long Lasting",
    "price": "PKR 880",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "pack-of-2-arencia-vitamin-c-booster-shot-serum-cream-30ml/783125",
    "image": "/shop-images/shop_img_151.webp",
    "title": "Pack Of 2 | Arencia Vitamin C Booster Shot Serum Cream 30ml",
    "price": "PKR 669",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "black-iron-wardrobe-organizer-with-wheels-shoe-rack/607094",
    "image": "/shop-images/shop_img_152.png",
    "title": "Black Iron Wardrobe Organizer with Wheels &amp; Shoe Rack",
    "price": "PKR 3,457",
    "rating": "4.2",
    "badge": "-30%"
  },
  {
    "id": "premium-wool-shawl-white-gold-border-3-yards/649661",
    "image": "/shop-images/shop_img_153.webp",
    "title": "Premium Wool Shawl White Gold Border 3 Yards",
    "price": "PKR 1,599",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "men-black-royal-crest-hoodie-track-suit-with-gold-floral-sleeves/682954",
    "image": "/shop-images/shop_img_154.webp",
    "title": "Men Black Royal Crest Hoodie Track Suit with Gold Floral Sleeves",
    "price": "PKR 1,840",
    "rating": "4.2",
    "badge": "-30%"
  },
  {
    "id": "12-pcs-rainbow-zircon-stone-bangles-set-silver-gold-plated/782854",
    "image": "/shop-images/shop_img_155.webp",
    "title": "12 Pcs Rainbow Zircon Stone Bangles Set Silver Gold Plated",
    "price": "PKR 1,170",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "richard-black-belt-skeleton-watch/741449",
    "image": "/shop-images/shop_img_156.webp",
    "title": "Richard Black Belt Skeleton Watch",
    "price": "PKR 2,430",
    "rating": "4.9",
    "badge": "-30%"
  },
  {
    "id": "autumn-and-winter-cotton-slippers-womens-home-indoor-warm-plush-thickened-couples-lightweight-outdoor-cotton-shoes-moon-shoes/100000076",
    "image": "/shop-images/shop_img_157.webp",
    "title": "Autumn and Winter Cotton Slippers Women&#x27;s Home Indoor Warm Plush Thickened Couple&#x27;s Lightweight Outdoor Cotton Shoes Moon Shoes",
    "price": "PKR 2,536",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "3-pcs-womens-unstitched-plain-suit/742191",
    "image": "/shop-images/shop_img_158.webp",
    "title": "3 Pcs Women&#x27;s Unstitched Plain Suit",
    "price": "PKR 870",
    "rating": "4.8",
    "badge": "-30%"
  },
  {
    "id": "men-s-positif-silver-watch-stainless-steel-watch-for-men/777978",
    "image": "/shop-images/shop_img_159.webp",
    "title": "Men’s Positif Silver Watch Stainless Steel Watch for Men",
    "price": "PKR 1,369",
    "rating": "5.0",
    "badge": "Top pick"
  },
  {
    "id": "men-s-unstitched-wool-plain-suit/680781",
    "image": "/shop-images/shop_img_160.webp",
    "title": "Men’s Unstitched Wool Plain Suit",
    "price": "PKR 1,769",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "men-color-block-fleece-hoodie-grey-black-white/668625",
    "image": "/shop-images/shop_img_161.webp",
    "title": "Men Color Block Fleece Hoodie Grey Black White",
    "price": "PKR 1,089",
    "rating": "4.3",
    "badge": "-30%"
  },
  {
    "id": "maroon-wash-wear-mens-suit-with-wool-shawl/665689",
    "image": "/shop-images/shop_img_162.webp",
    "title": "Maroon Wash &amp; Wear Men&#x27;s Suit with Wool Shawl",
    "price": "PKR 2,910",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "19-in-1-makeup-deal/751509",
    "image": "/shop-images/shop_img_163.webp",
    "title": "19 in 1 Makeup Deal",
    "price": "PKR 2,369",
    "rating": "4.6",
    "badge": "-30%"
  },
  {
    "id": "black-mens-hoodie-polyester-slim-fit-winter-wear/664923",
    "image": "/shop-images/shop_img_164.webp",
    "title": "Black Men&#x27;s Hoodie Polyester Slim Fit Winter Wear",
    "price": "PKR 1,039",
    "rating": "5.0",
    "badge": "-30%"
  },
  {
    "id": "black-thermal-fleece-leg-warmers-for-winter-warmth/696466",
    "image": "/shop-images/shop_img_165.webp",
    "title": "Black Thermal Fleece Leg Warmers for Winter Warmth",
    "price": "PKR 569",
    "rating": "4.5",
    "badge": "-30%"
  },
  {
    "id": "women-watches-stylish-branded-women-watches-golden-stainless-steel-chain-women-watches-expensive-look-watches-for-girls-watches-for-girls-simple-watches-for-girls-with-box-ladies-watch/759034",
    "image": "/shop-images/shop_img_166.webp",
    "title": "Women Watches Stylish Branded | Women Watches Golden Stainless Steel Chain | Women Watches Expensive Look | Watches for Girls | Watches for Girls Simple | Watches for Girls with Box | Ladies Watch",
    "price": "PKR 749",
    "rating": "4.8",
    "badge": "-30%"
  },
  {
    "id": "abstract-art-flower-wall-decor/785576",
    "image": "/shop-images/shop_img_167.webp",
    "title": "Abstract Art Flower Wall Decor",
    "price": "PKR 800",
    "rating": "1",
    "badge": "-30%"
  }
];
