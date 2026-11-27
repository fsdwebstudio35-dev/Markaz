export interface BlogCategory {
  href: string;
  slug: string;
  name: string;
  count: number;
}

export interface BlogPostCard {
  href: string;
  slug: string;
  imgSrc: string;
  badge: string;
  title: string;
  summary: string;
  date: string;
  dateTime: string;
}

export interface BlogSection {
  heading: string;
  viewAllHref: string | null;
  viewAllCount: number | null;
  cards: BlogPostCard[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    "href": "/blog-post/category/business-ideas",
    "slug": "business-ideas",
    "name": "Business Ideas",
    "count": 203
  },
  {
    "href": "/blog-post/category/dropshipping",
    "slug": "dropshipping",
    "name": "Dropshipping",
    "count": 58
  },
  {
    "href": "/blog-post/category/online-selling",
    "slug": "online-selling",
    "name": "Online Selling",
    "count": 43
  },
  {
    "href": "/blog-post/category/online-shopping",
    "slug": "online-shopping",
    "name": "Online Shopping",
    "count": 38
  },
  {
    "href": "/blog-post/category/company",
    "slug": "company",
    "name": "Company",
    "count": 15
  },
  {
    "href": "/blog-post/category/books",
    "slug": "books",
    "name": "Books",
    "count": 14
  },
  {
    "href": "/blog-post/category/marketing",
    "slug": "marketing",
    "name": "Marketing",
    "count": 10
  },
  {
    "href": "/blog-post/category/earning-apps",
    "slug": "earning-apps",
    "name": "Earning Apps",
    "count": 10
  },
  {
    "href": "/blog-post/category/case-study",
    "slug": "case-study",
    "name": "Case Study",
    "count": 8
  },
  {
    "href": "/blog-post/category/product",
    "slug": "product",
    "name": "Product",
    "count": 7
  },
  {
    "href": "/blog-post/category/growth",
    "slug": "growth",
    "name": "Growth",
    "count": 6
  }
];

export const BLOG_SECTIONS: BlogSection[] = [
  {
    "heading": "Latest from across the blog",
    "viewAllHref": null,
    "viewAllCount": null,
    "cards": [
      {
        "href": "/blog-post/abaya-fabrics-compared-nida-crepe-georgette",
        "slug": "abaya-fabrics-compared-nida-crepe-georgette",
        "imgSrc": "/blog-images/abaya-fabrics-compared-nida-crepe-georgette.png",
        "badge": "Online Shopping",
        "title": "Abaya Fabrics in Pakistan: Nida, Crepe and Georgette Compared",
        "summary": "Nida, crepe or georgette? How the three abaya fabrics differ on drape, creasing and opacity, which suits Pakistani heat, and how to read a listing.",
        "date": "15 Oct 2026",
        "dateTime": "2026-10-15T00:00:00.000Z"
      },
      {
        "href": "/blog-post/who-pays-delivery-charges-in-dropshipping-pakistan",
        "slug": "who-pays-delivery-charges-in-dropshipping-pakistan",
        "imgSrc": "/blog-images/who-pays-delivery-charges-in-dropshipping-pakistan.png",
        "badge": "Dropshipping",
        "title": "Who Pays Delivery Charges in Dropshipping? (Pakistan)",
        "summary": "The customer pays delivery on an order that completes. You carry it when a COD parcel is refused. How Pakistani resellers price for both.",
        "date": "14 Sep 2026",
        "dateTime": "2026-09-14T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-handle-refunds-returns-as-a-reseller",
        "slug": "how-to-handle-refunds-returns-as-a-reseller",
        "imgSrc": "/blog-images/how-to-handle-refunds-returns-as-a-reseller.png",
        "badge": "Online Selling",
        "title": "How to Handle Refunds & Returns as a Reseller in Pakistan",
        "summary": "A refund request is not a fight. The policy to write first, the four kinds of return, what to say in the chat, and how to settle a COD refund.",
        "date": "17 Sep 2026",
        "dateTime": "2026-09-17T00:00:00.000Z"
      },
      {
        "href": "/blog-post/what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "slug": "what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "imgSrc": "/blog-images/what-is-fob-price-shipping-terms-for-pakistani-buyers.png",
        "badge": "Business Ideas",
        "title": "What Is FOB Price? Shipping Terms for Pakistani Buyers",
        "summary": "FOB price is what a supplier charges to load your goods onto the ship. What EXW, FOB, CIF and DDP each cover, and what lands in Pakistan.",
        "date": "30 Oct 2026",
        "dateTime": "2026-10-30T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-sell-things-on-instagram-without-a-website",
        "slug": "how-to-sell-things-on-instagram-without-a-website",
        "imgSrc": "/blog-images/how-to-sell-things-on-instagram-without-a-website.png",
        "badge": "Marketing",
        "title": "How to sell things on Instagram without a website",
        "summary": "Discover how to earn money through social commerce in Pakistan using Markaz and Instagram. Learn about opportunities for resellers, especially women entrepreneurs.",
        "date": "9 Jun 2026",
        "dateTime": "2026-06-09T09:00:00.000Z"
      },
      {
        "href": "/blog-post/easy-ways-to-earn-money-in-pakistan",
        "slug": "easy-ways-to-earn-money-in-pakistan",
        "imgSrc": "/blog-images/66dad2595b16d268053e933d_Easy_Ways_to_Earn_Money_in_Pakistan.webp",
        "badge": "Earning Apps",
        "title": "14 Easy Ways to Earn Money in Pakistan (2026)",
        "summary": "Wondering what are the top easy ways to earn money in Pakistan? We have you covered with our ultimate guide for 2024!",
        "date": "9 Feb 2025",
        "dateTime": "2025-02-09T23:08:52.000Z"
      },
      {
        "href": "/blog-post/learn-why-markaz-is-the-1-online-app-in-pakistan",
        "slug": "learn-why-markaz-is-the-1-online-app-in-pakistan",
        "imgSrc": "/blog-images/66bcfc99dcf16d7f6cf09ea7_62bea8399b1e7e0aec7c514c_Slide12.webp",
        "badge": "Company",
        "title": "Why Markaz Is the #1 Online App in Pakistan (2026)",
        "summary": "Discover why Markaz is Pakistan's #1 online app, empowering entrepreneurs with over 150,000 products for hassle-free reselling and dropshipping.",
        "date": "31 Oct 2024",
        "dateTime": "2024-10-31T10:29:24.000Z"
      },
      {
        "href": "/blog-post/art-supplies-and-stationery-for-beginners",
        "slug": "art-supplies-and-stationery-for-beginners",
        "imgSrc": "/blog-images/art-supplies-and-stationery-for-beginners.png",
        "badge": "Books",
        "title": "Starting to Draw or Paint? The Beginner's Art Supply Guide for Pakistan",
        "summary": "The art supplies actually worth buying as a beginner — sketching, watercolour and calligraphy starter kits without overspending, all with COD across Pakistan.",
        "date": "13 Jul 2026",
        "dateTime": "2026-07-13T09:00:00.000Z"
      }
    ]
  },
  {
    "heading": "Online Shopping",
    "viewAllHref": "/blog-post/category/online-shopping",
    "viewAllCount": 38,
    "cards": [
      {
        "href": "/blog-post/abaya-fabrics-compared-nida-crepe-georgette",
        "slug": "abaya-fabrics-compared-nida-crepe-georgette",
        "imgSrc": "/blog-images/abaya-fabrics-compared-nida-crepe-georgette.png",
        "badge": "Online Shopping",
        "title": "Abaya Fabrics in Pakistan: Nida, Crepe and Georgette Compared",
        "summary": "Nida, crepe or georgette? How the three abaya fabrics differ on drape, creasing and opacity, which suits Pakistani heat, and how to read a listing.",
        "date": "15 Oct 2026",
        "dateTime": "2026-10-15T00:00:00.000Z"
      },
      {
        "href": "/blog-post/power-banks-how-many-mah-do-you-need",
        "slug": "power-banks-how-many-mah-do-you-need",
        "imgSrc": "/blog-images/power-banks-how-many-mah-do-you-need.png",
        "badge": "Online Shopping",
        "title": "Best Power Bank in Pakistan: How Many mAh Do You Need?",
        "summary": "Most people need 10,000mAh. How to size a power bank from your phone's battery, why the rated number never arrives, the weight test and flight limits.",
        "date": "6 Oct 2026",
        "dateTime": "2026-10-06T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-get-your-shoe-size-right-when-ordering",
        "slug": "how-to-get-your-shoe-size-right-when-ordering",
        "imgSrc": "/blog-images/how-to-get-your-shoe-size-right-when-ordering.png",
        "badge": "Online Shopping",
        "title": "How to Get Your Shoe Size Right When Ordering",
        "summary": "Measure your foot in cm, then buy against the seller's chart. How UK, US, EU and CN sizes line up, why China shoes run small, what to check at the door.",
        "date": "3 Oct 2026",
        "dateTime": "2026-10-03T00:00:00.000Z"
      },
      {
        "href": "/blog-post/picking-a-school-bag-that-lasts-the-year",
        "slug": "picking-a-school-bag-that-lasts-the-year",
        "imgSrc": "/blog-images/picking-a-school-bag-that-lasts-the-year.png",
        "badge": "Online Shopping",
        "title": "Picking a School Bag That Lasts the Year",
        "summary": "How to pick a school bag that survives the year: the zip, strap joins, base and stitching to check, sizing by grade, and what to inspect on delivery.",
        "date": "2 Oct 2026",
        "dateTime": "2026-10-02T00:00:00.000Z"
      },
      {
        "href": "/blog-post/what-to-gift-someone-you-barely-know",
        "slug": "what-to-gift-someone-you-barely-know",
        "imgSrc": "/blog-images/what-to-gift-someone-you-barely-know.png",
        "badge": "Online Shopping",
        "title": "What to Gift Someone You Barely Know",
        "summary": "Gift ideas for a colleague, a neighbour or an in-law you barely know: the sizeless picks that are hard to get wrong, what to avoid, and how to order in time.",
        "date": "30 Sep 2026",
        "dateTime": "2026-09-30T00:00:00.000Z"
      },
      {
        "href": "/blog-post/office-wear-for-women-in-pakistan-building-a-work-capsule",
        "slug": "office-wear-for-women-in-pakistan-building-a-work-capsule",
        "imgSrc": "/blog-images/office-wear-for-women-in-pakistan-building-a-work-capsule.png",
        "badge": "Online Shopping",
        "title": "Office Wear for Women in Pakistan: Building a Work Capsule",
        "summary": "An office capsule wardrobe for Pakistan: how many pieces you need, fabrics that survive summer, the palette rule, and ordering online without sizing errors.",
        "date": "29 Sep 2026",
        "dateTime": "2026-09-29T00:00:00.000Z"
      },
      {
        "href": "/blog-post/choosing-toys-by-age-without-wasting-money",
        "slug": "choosing-toys-by-age-without-wasting-money",
        "imgSrc": "/blog-images/choosing-toys-by-age-without-wasting-money.png",
        "badge": "Online Shopping",
        "title": "Choosing Toys by Age Without Wasting Money",
        "summary": "How to choose toys by age in Pakistan: what the 3+ label means, what works at each stage, the safety checks to do at the door, and where money gets wasted.",
        "date": "28 Sep 2026",
        "dateTime": "2026-09-28T00:00:00.000Z"
      },
      {
        "href": "/blog-post/choosing-a-water-bottle-that-survives-a-pakistani-summer",
        "slug": "choosing-a-water-bottle-that-survives-a-pakistani-summer",
        "imgSrc": "/blog-images/choosing-a-water-bottle-that-survives-a-pakistani-summer.png",
        "badge": "Online Shopping",
        "title": "Choosing a Water Bottle That Survives a Pakistani Summer",
        "summary": "How to pick a water bottle that holds up to a Pakistani summer: double-wall vacuum vs plastic, which lids leak, sizing, and what to check before you pay.",
        "date": "27 Sep 2026",
        "dateTime": "2026-09-27T00:00:00.000Z"
      }
    ]
  },
  {
    "heading": "Dropshipping",
    "viewAllHref": "/blog-post/category/dropshipping",
    "viewAllCount": 58,
    "cards": [
      {
        "href": "/blog-post/who-pays-delivery-charges-in-dropshipping-pakistan",
        "slug": "who-pays-delivery-charges-in-dropshipping-pakistan",
        "imgSrc": "/blog-images/who-pays-delivery-charges-in-dropshipping-pakistan.png",
        "badge": "Dropshipping",
        "title": "Who Pays Delivery Charges in Dropshipping? (Pakistan)",
        "summary": "The customer pays delivery on an order that completes. You carry it when a COD parcel is refused. How Pakistani resellers price for both.",
        "date": "14 Sep 2026",
        "dateTime": "2026-09-14T00:00:00.000Z"
      },
      {
        "href": "/blog-post/cod-return-rates-in-pakistan-how-to-reduce-them",
        "slug": "cod-return-rates-in-pakistan-how-to-reduce-them",
        "imgSrc": "/blog-images/cod-return-rates-in-pakistan-how-to-reduce-them.png",
        "badge": "Dropshipping",
        "title": "COD Return Rates in Pakistan: Measure Yours, Then Cut It",
        "summary": "Refused COD parcels quietly decide whether a reseller's margin survives. How to measure your own RTO rate, cost a failed parcel, and bring the number down.",
        "date": "12 Sep 2026",
        "dateTime": "2026-09-12T00:00:00.000Z"
      },
      {
        "href": "/blog-post/dropshipping-in-lahore-supplier-cod-guide",
        "slug": "dropshipping-in-lahore-supplier-cod-guide",
        "imgSrc": "/blog-images/dropshipping-in-lahore-supplier-cod-guide.png",
        "badge": "Dropshipping",
        "title": "Dropshipping in Lahore: Supplier & COD Guide",
        "summary": "How dropshipping works in Lahore: where resellers find suppliers, how cash on delivery pays out, what sells here, and how to cut costly refusals.",
        "date": "11 Aug 2026",
        "dateTime": "2026-08-11T00:00:00.000Z"
      },
      {
        "href": "/blog-post/kids-toys-wholesale-in-pakistan-for-resellers",
        "slug": "kids-toys-wholesale-in-pakistan-for-resellers",
        "imgSrc": "/blog-images/kids-toys-wholesale-in-pakistan-for-resellers.png",
        "badge": "Dropshipping",
        "title": "Kids' Toys Wholesale in Pakistan for Resellers",
        "summary": "The three ways Pakistani resellers source toys wholesale, which toy categories actually move, what to check for safety, and how to price around COD returns.",
        "date": "10 Aug 2026",
        "dateTime": "2026-08-10T00:00:00.000Z"
      },
      {
        "href": "/blog-post/dropshipping-in-karachi-cod-how-to-start",
        "slug": "dropshipping-in-karachi-cod-how-to-start",
        "imgSrc": "/blog-images/dropshipping-in-karachi-cod-how-to-start.png",
        "badge": "Dropshipping",
        "title": "Dropshipping in Karachi: COD & How to Start",
        "summary": "How dropshipping works in Karachi: cutting COD refusals, where the stock comes from, what sells here, and how to take your first order without buying any.",
        "date": "9 Aug 2026",
        "dateTime": "2026-08-09T00:00:00.000Z"
      },
      {
        "href": "/blog-post/best-home-kitchen-products-to-resell-in-pakistan",
        "slug": "best-home-kitchen-products-to-resell-in-pakistan",
        "imgSrc": "/blog-images/best-home-kitchen-products-to-resell-in-pakistan.png",
        "badge": "Dropshipping",
        "title": "Best Home & Kitchen Products to Resell in Pakistan",
        "summary": "The home and kitchen categories that actually sell in Pakistan, the ones that break in transit, and how to price, pack and source them as a reseller.",
        "date": "8 Aug 2026",
        "dateTime": "2026-08-08T00:00:00.000Z"
      },
      {
        "href": "/blog-post/best-gadgets-accessories-to-dropship-in-pakistan",
        "slug": "best-gadgets-accessories-to-dropship-in-pakistan",
        "imgSrc": "/blog-images/best-gadgets-accessories-to-dropship-in-pakistan.png",
        "badge": "Dropshipping",
        "title": "Best Gadgets & Accessories to Dropship in Pakistan",
        "summary": "The gadget and accessory categories that actually sell in Pakistan, the ones that cause returns, and how to price and source them as a reseller.",
        "date": "7 Aug 2026",
        "dateTime": "2026-08-07T00:00:00.000Z"
      },
      {
        "href": "/blog-post/daraz-vs-markaz-for-resellers-fees-cod-margins",
        "slug": "daraz-vs-markaz-for-resellers-fees-cod-margins",
        "imgSrc": "/blog-images/daraz-vs-markaz-for-resellers-fees-cod-margins.png",
        "badge": "Dropshipping",
        "title": "Daraz vs Markaz for Resellers: Fees, COD & Margins",
        "summary": "Daraz vs Markaz for resellers in Pakistan: how the fees actually stack up, who carries the cash-on-delivery risk, and how the margin maths differs.",
        "date": "6 Aug 2026",
        "dateTime": "2026-08-06T00:00:00.000Z"
      }
    ]
  },
  {
    "heading": "Online Selling",
    "viewAllHref": "/blog-post/category/online-selling",
    "viewAllCount": 43,
    "cards": [
      {
        "href": "/blog-post/how-to-handle-refunds-returns-as-a-reseller",
        "slug": "how-to-handle-refunds-returns-as-a-reseller",
        "imgSrc": "/blog-images/how-to-handle-refunds-returns-as-a-reseller.png",
        "badge": "Online Selling",
        "title": "How to Handle Refunds & Returns as a Reseller in Pakistan",
        "summary": "A refund request is not a fight. The policy to write first, the four kinds of return, what to say in the chat, and how to settle a COD refund.",
        "date": "17 Sep 2026",
        "dateTime": "2026-09-17T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-get-repeat-customers-when-selling-online",
        "slug": "how-to-get-repeat-customers-when-selling-online",
        "imgSrc": "/blog-images/how-to-get-repeat-customers-when-selling-online.png",
        "badge": "Online Selling",
        "title": "How to Get Repeat Customers When Selling Online in Pakistan",
        "summary": "Your second sale costs far less than your first. The saved customer list, the three follow-up messages and the parcel habits that bring buyers back.",
        "date": "16 Sep 2026",
        "dateTime": "2026-09-16T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-make-instagram-reels-that-sell-products",
        "slug": "how-to-make-instagram-reels-that-sell-products",
        "imgSrc": "/blog-images/how-to-make-instagram-reels-that-sell-products.png",
        "badge": "Online Selling",
        "title": "How to Make Instagram Reels That Sell Products in Pakistan",
        "summary": "A Reel sells when it shows the product working in three seconds and says the price. The filming, captions and DM flow that turn views into orders.",
        "date": "15 Sep 2026",
        "dateTime": "2026-09-15T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-build-customer-trust-when-selling-online-in-pakistan",
        "slug": "how-to-build-customer-trust-when-selling-online-in-pakistan",
        "imgSrc": "/blog-images/how-to-build-customer-trust-when-selling-online-in-pakistan.png",
        "badge": "Online Selling",
        "title": "How to Build Customer Trust When Selling Online in Pakistan",
        "summary": "Pakistani buyers have been burned before. The signals that make a stranger order from a new online seller, and the ones that quietly lose the sale.",
        "date": "13 Sep 2026",
        "dateTime": "2026-09-13T00:00:00.000Z"
      },
      {
        "href": "/blog-post/is-affiliate-marketing-halal-an-islamic-perspective",
        "slug": "is-affiliate-marketing-halal-an-islamic-perspective",
        "imgSrc": "/blog-images/is-affiliate-marketing-halal-an-islamic-perspective.png",
        "badge": "Online Selling",
        "title": "Is Affiliate Marketing Halal? An Islamic Perspective",
        "summary": "Affiliate marketing is paid referral, not trading. The conditions scholars attach, the practices that break them, and how to check a programme first.",
        "date": "11 Sep 2026",
        "dateTime": "2026-09-11T00:00:00.000Z"
      },
      {
        "href": "/blog-post/product-bundling-raise-your-average-order-value",
        "slug": "product-bundling-raise-your-average-order-value",
        "imgSrc": "/blog-images/product-bundling-raise-your-average-order-value.png",
        "badge": "Online Selling",
        "title": "Product Bundling: Raise Your Average Order Value",
        "summary": "Your cost per parcel is fixed, so a second item in the same order is nearly all margin. Five bundle types, how to price one, and what it does to COD.",
        "date": "16 Aug 2026",
        "dateTime": "2026-08-16T00:00:00.000Z"
      },
      {
        "href": "/blog-post/packaging-branding-for-small-online-sellers-in-pakistan",
        "slug": "packaging-branding-for-small-online-sellers-in-pakistan",
        "imgSrc": "/blog-images/packaging-branding-for-small-online-sellers-in-pakistan.png",
        "badge": "Online Selling",
        "title": "Packaging & Branding for Small Online Sellers in Pakistan",
        "summary": "Packaging protects the parcel; branding makes the buyer remember you. What a small Pakistani seller should buy, what to skip, and what to spend on later.",
        "date": "15 Aug 2026",
        "dateTime": "2026-08-15T00:00:00.000Z"
      },
      {
        "href": "/blog-post/tiktok-shop-for-resellers-in-pakistan-how-to-start",
        "slug": "tiktok-shop-for-resellers-in-pakistan-how-to-start",
        "imgSrc": "/blog-images/tiktok-shop-for-resellers-in-pakistan-how-to-start.png",
        "badge": "Online Selling",
        "title": "TikTok Shop for Resellers in Pakistan: How to Start",
        "summary": "TikTok Shop is not open to Pakistani sellers yet. Here is the setup that works now: TikTok as the shop window, orders closed on WhatsApp, COD.",
        "date": "14 Aug 2026",
        "dateTime": "2026-08-14T00:00:00.000Z"
      }
    ]
  },
  {
    "heading": "Business Ideas",
    "viewAllHref": "/blog-post/category/business-ideas",
    "viewAllCount": 203,
    "cards": [
      {
        "href": "/blog-post/what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "slug": "what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "imgSrc": "/blog-images/what-is-fob-price-shipping-terms-for-pakistani-buyers.png",
        "badge": "Business Ideas",
        "title": "What Is FOB Price? Shipping Terms for Pakistani Buyers",
        "summary": "FOB price is what a supplier charges to load your goods onto the ship. What EXW, FOB, CIF and DDP each cover, and what lands in Pakistan.",
        "date": "30 Oct 2026",
        "dateTime": "2026-10-30T00:00:00.000Z"
      },
      {
        "href": "/blog-post/what-is-white-labeling-and-when-it-pays-in-pakistan",
        "slug": "what-is-white-labeling-and-when-it-pays-in-pakistan",
        "imgSrc": "/blog-images/what-is-white-labeling-and-when-it-pays-in-pakistan.png",
        "badge": "Business Ideas",
        "title": "What Is White Labeling? And When It Pays in Pakistan",
        "summary": "White labeling means selling a generic product under your own brand. What it involves, how it differs from private label and OEM, and when it pays.",
        "date": "19 Oct 2026",
        "dateTime": "2026-10-19T00:00:00.000Z"
      },
      {
        "href": "/blog-post/print-on-demand-in-pakistan-what-actually-works",
        "slug": "print-on-demand-in-pakistan-what-actually-works",
        "imgSrc": "/blog-images/print-on-demand-in-pakistan-what-actually-works.png",
        "badge": "Business Ideas",
        "title": "Print on Demand in Pakistan: What Actually Works",
        "summary": "Print on demand in Pakistan breaks on payments, not printing. What works: a local printer, designs a second buyer wants, and prepaid batch orders.",
        "date": "18 Oct 2026",
        "dateTime": "2026-10-18T00:00:00.000Z"
      },
      {
        "href": "/blog-post/how-to-open-a-cdc-investor-account-in-pakistan",
        "slug": "how-to-open-a-cdc-investor-account-in-pakistan",
        "imgSrc": "/blog-images/how-to-open-a-cdc-investor-account-in-pakistan.png",
        "badge": "Business Ideas",
        "title": "How to Open a CDC Investor Account in Pakistan",
        "summary": "What a CDC account actually holds, the two ways to hold one, what you need to open it, and what it does not protect you from.",
        "date": "5 Oct 2026",
        "dateTime": "2026-10-05T00:00:00.000Z"
      },
      {
        "href": "/blog-post/what-the-kse-100-actually-measures",
        "slug": "what-the-kse-100-actually-measures",
        "imgSrc": "/blog-images/what-the-kse-100-actually-measures.png",
        "badge": "Business Ideas",
        "title": "What the KSE-100 Actually Measures",
        "summary": "The KSE-100 is 100 companies, not the whole market. What the level means, how the weighting works, and why a rising index can mislead.",
        "date": "5 Oct 2026",
        "dateTime": "2026-10-05T00:00:00.000Z"
      },
      {
        "href": "/blog-post/psx-dividends-from-board-approval-to-your-bank",
        "slug": "psx-dividends-from-board-approval-to-your-bank",
        "imgSrc": "/blog-images/psx-dividends-from-board-approval-to-your-bank.png",
        "badge": "Business Ideas",
        "title": "PSX Dividends: From Board Approval to Your Bank",
        "summary": "The dates between a board approving a dividend and cash arriving, why the ex-date decides who gets paid, and what yield does not tell you.",
        "date": "5 Oct 2026",
        "dateTime": "2026-10-05T00:00:00.000Z"
      },
      {
        "href": "/blog-post/is-a-psx-stock-shariah-compliant-the-screens-explained",
        "slug": "is-a-psx-stock-shariah-compliant-the-screens-explained",
        "imgSrc": "/blog-images/is-a-psx-stock-shariah-compliant-the-screens-explained.png",
        "badge": "Business Ideas",
        "title": "Is a PSX Stock Shariah-Compliant? The Screens Explained",
        "summary": "Screening tests the balance sheet as well as the business. Why a permissible company can fail, and why compliant status changes.",
        "date": "5 Oct 2026",
        "dateTime": "2026-10-05T00:00:00.000Z"
      },
      {
        "href": "/blog-post/calculating-zakat-on-a-psx-portfolio",
        "slug": "calculating-zakat-on-a-psx-portfolio",
        "imgSrc": "/blog-images/calculating-zakat-on-a-psx-portfolio.png",
        "badge": "Business Ideas",
        "title": "Calculating Zakat on a PSX Portfolio",
        "summary": "Why the reason you hold shares changes the treatment, which value you use, and how deduction at source fits in.",
        "date": "5 Oct 2026",
        "dateTime": "2026-10-05T00:00:00.000Z"
      }
    ]
  },
  {
    "heading": "Marketing",
    "viewAllHref": "/blog-post/category/marketing",
    "viewAllCount": 10,
    "cards": [
      {
        "href": "/blog-post/how-to-sell-things-on-instagram-without-a-website",
        "slug": "how-to-sell-things-on-instagram-without-a-website",
        "imgSrc": "/blog-images/how-to-sell-things-on-instagram-without-a-website.png",
        "badge": "Marketing",
        "title": "How to sell things on Instagram without a website",
        "summary": "Discover how to earn money through social commerce in Pakistan using Markaz and Instagram. Learn about opportunities for resellers, especially women entrepreneurs.",
        "date": "9 Jun 2026",
        "dateTime": "2026-06-09T09:00:00.000Z"
      },
      {
        "href": "/blog-post/facebook-ads-library",
        "slug": "facebook-ads-library",
        "imgSrc": "/blog-images/66bcfab0eca3c4483b7a8646_6378350aa818d7a65059a374_How_to_Use_the_Facebook_Ads_Library_for_Market_Research.webp",
        "badge": "Marketing",
        "title": "How to Use the Facebook Ads Library for Market Research",
        "summary": "Enhance your advertising strategy with Facebook Ads Library. Gain insights and stay ahead of the competition.",
        "date": "14 Jan 2025",
        "dateTime": "2025-01-14T17:45:12.000Z"
      },
      {
        "href": "/blog-post/make-money-with-facebook-ads",
        "slug": "make-money-with-facebook-ads",
        "imgSrc": "/blog-images/66bcfca01ec1045784359f22_64f18064ed886d13a64c0f2a_Make_Money_with_Facebook_Ads_Proven_Strategies_for_Profitable_Earnings-19.webp",
        "badge": "Marketing",
        "title": "Make Money with Facebook Ads | Proven Strategies for Profitable Earnings",
        "summary": "Unlock Facebook ad revenue with proven strategies for targeted advertising. Elevate your earnings today!",
        "date": "31 Oct 2024",
        "dateTime": "2024-10-31T10:11:52.000Z"
      },
      {
        "href": "/blog-post/best-e-commerce-platforms",
        "slug": "best-e-commerce-platforms",
        "imgSrc": "/blog-images/66bcfa72-the-5-best-e-commerce-platforms-in-pakistan-ranked.png",
        "badge": "Marketing",
        "title": "5 Best E-Commerce Platforms in Pakistan, Ranked (2026)",
        "summary": "Find the best e-commerce platforms in Pakistan with our ranking guide. Launch and grow your online business successfully",
        "date": "30 Oct 2024",
        "dateTime": "2024-10-30T10:54:52.000Z"
      },
      {
        "href": "/blog-post/customer-satisfaction",
        "slug": "customer-satisfaction",
        "imgSrc": "/blog-images/66bcfa8d-the-importance-of-customer-satisfaction-for-small-businesses.jpeg",
        "badge": "Marketing",
        "title": "The Importance of Customer Satisfaction for Small Businesses",
        "summary": "Unleash business success: prioritize customer satisfaction, boost loyalty, increase sales. Learn more!",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/free-publicity-ideas",
        "slug": "free-publicity-ideas",
        "imgSrc": "/blog-images/66bcfab7c646b25f9c18859a_632af7ec79ecfd743507c4ea_Slide5.webp",
        "badge": "Marketing",
        "title": "5 Free Publicity Ideas to Get Your Business Press",
        "summary": "Discover 5 free publicity ideas to promote your business effectively, from leveraging social media to engaging with local media and influencers.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/how-does-merchandising-work",
        "slug": "how-does-merchandising-work",
        "imgSrc": "/blog-images/66bcfc85cbc2a31f48e03077_630cb70099026fa98a4a40c9_Slide8.webp",
        "badge": "Marketing",
        "title": "How does Merchandising Work? Everything you need to know",
        "summary": "Do you know what goes into an effective online merchandising strategy? Here are all the essentials that you need to know",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/how-to-advertise-products-online",
        "slug": "how-to-advertise-products-online",
        "imgSrc": "/blog-images/66bcfc81ae1309b4b35dc13f_637836c2707d74d6240e0364_The_5_Best_Ways_to_Advertise_Products_Online.webp",
        "badge": "Marketing",
        "title": "The 8 Best Ways to Advertise Products Online",
        "summary": "Maximize online sales: 8 best ways to advertise products and grow your business!",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      }
    ]
  },
  {
    "heading": "Earning Apps",
    "viewAllHref": "/blog-post/category/earning-apps",
    "viewAllCount": 10,
    "cards": [
      {
        "href": "/blog-post/easy-ways-to-earn-money-in-pakistan",
        "slug": "easy-ways-to-earn-money-in-pakistan",
        "imgSrc": "/blog-images/66dad2595b16d268053e933d_Easy_Ways_to_Earn_Money_in_Pakistan.webp",
        "badge": "Earning Apps",
        "title": "14 Easy Ways to Earn Money in Pakistan (2026)",
        "summary": "Wondering what are the top easy ways to earn money in Pakistan? We have you covered with our ultimate guide for 2024!",
        "date": "9 Feb 2025",
        "dateTime": "2025-02-09T23:08:52.000Z"
      },
      {
        "href": "/blog-post/best-online-earning-apps-and-websites-in-pakistan",
        "slug": "best-online-earning-apps-and-websites-in-pakistan",
        "imgSrc": "/blog-images/66bcfa7374b41c90f32db81f_6308b37876db2781c5de0846_Slide8.webp",
        "badge": "Earning Apps",
        "title": "57 Best Online Earning Apps in Pakistan (2026)",
        "summary": "Looking for an easy way to earn some extra money? Check out these top 57 online earning apps and websites!",
        "date": "1 Nov 2024",
        "dateTime": "2024-11-01T19:50:48.000Z"
      },
      {
        "href": "/blog-post/online-work-opportunities-without-investment",
        "slug": "online-work-opportunities-without-investment",
        "imgSrc": "/blog-images/66bcfcc6c6c2c023a36b8d78_63a0116736cbb37be3b18c16_7_Online_Work_Opportunities_without_Investment_in_Pakistan.webp",
        "badge": "Earning Apps",
        "title": "15 Online Work Opportunities Without Investment in Pakistan (2026)",
        "summary": "Explore diverse online job categories: writing, design, marketing, web development, etc. Find your perfect fit!",
        "date": "31 Oct 2024",
        "dateTime": "2024-10-31T10:57:05.000Z"
      },
      {
        "href": "/blog-post/sell-products-online-in-pakistan",
        "slug": "sell-products-online-in-pakistan",
        "imgSrc": "/blog-images/66bcfce94e958ad02602a63b_6378365d359e1d8d3b73aaa8_Sell_Products_Online_in_Pakistan_through_the_Markaz_App.webp",
        "badge": "Earning Apps",
        "title": "Sell Products Online in Pakistan through the Markaz App",
        "summary": "With the help of social commerce platforms like the Markaz App, online selling has never been easier in Pakistan",
        "date": "22 Oct 2024",
        "dateTime": "2024-10-22T06:09:38.000Z"
      },
      {
        "href": "/blog-post/free-earning-websites",
        "slug": "free-earning-websites",
        "imgSrc": "/blog-images/66bcfab6eded5e709a76d9bb_639c74398adaf03af2068f12_17._15__Free_Earning_Websites_in_Pakistan.webp",
        "badge": "Earning Apps",
        "title": "23 Free Earning Websites in Pakistan (2026)",
        "summary": "Explore 15+ reliable and trusted Pakistani websites for free online earning from home with this comprehensive list.",
        "date": "22 Oct 2024",
        "dateTime": "2024-10-22T05:47:06.000Z"
      },
      {
        "href": "/blog-post/money-making-apps-in-pakistan",
        "slug": "money-making-apps-in-pakistan",
        "imgSrc": "/blog-images/66bcfcaa992594ecb319b2ba_6308c784acfcb62d2a28e804_Slide5.webp",
        "badge": "Earning Apps",
        "title": "17 Best Money Making Apps in Pakistan (2026)",
        "summary": "Discover 17 of the best money-making apps in Pakistan, offering easy ways to earn extra income through tasks, freelancing, and reselling.",
        "date": "22 Oct 2024",
        "dateTime": "2024-10-22T05:34:07.000Z"
      },
      {
        "href": "/blog-post/zarya-app",
        "slug": "zarya-app",
        "imgSrc": "/blog-images/66bcfd1d2074656808339dc3_639c830dc3ed38985803b4bc_20._Why_Markaz_is_the_best_Zarya_App_Alternative.webp",
        "badge": "Earning Apps",
        "title": "Markaz vs Zarya App: The Best Alternative in Pakistan (2026)",
        "summary": "Check out why Markaz is the best Zarya App Alternative for 2024.",
        "date": "4 Oct 2024",
        "dateTime": "2024-10-04T16:57:39.000Z"
      },
      {
        "href": "/blog-post/make-money-on-instagram",
        "slug": "make-money-on-instagram",
        "imgSrc": "/blog-images/66bcfca004d7a23addb64953_630c4c9497b687591ca5a128_Slide7.webp",
        "badge": "Earning Apps",
        "title": "7 Best Ways to Make Money on Instagram (2026)",
        "summary": "Unlock Instagram's earning potential with the 7 best ways to make money on this popular social media platform.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      }
    ]
  },
  {
    "heading": "Company",
    "viewAllHref": "/blog-post/category/company",
    "viewAllCount": 15,
    "cards": [
      {
        "href": "/blog-post/learn-why-markaz-is-the-1-online-app-in-pakistan",
        "slug": "learn-why-markaz-is-the-1-online-app-in-pakistan",
        "imgSrc": "/blog-images/66bcfc99dcf16d7f6cf09ea7_62bea8399b1e7e0aec7c514c_Slide12.webp",
        "badge": "Company",
        "title": "Why Markaz Is the #1 Online App in Pakistan (2026)",
        "summary": "Discover why Markaz is Pakistan's #1 online app, empowering entrepreneurs with over 150,000 products for hassle-free reselling and dropshipping.",
        "date": "31 Oct 2024",
        "dateTime": "2024-10-31T10:29:24.000Z"
      },
      {
        "href": "/blog-post/increase-profit-margin-for-your-business",
        "slug": "increase-profit-margin-for-your-business",
        "imgSrc": "/blog-images/66bcfc92a12c80be7d4e0b1e_635fa4453010032b723bcb7b_6_Ways_to_Increase_Profit_Margin_for_Your_Business.webp",
        "badge": "Company",
        "title": "6 Ways to Increase Profit Margin for Your Business",
        "summary": "Increase your profit margin with these 6 effective strategies, focusing on cost reduction, pricing adjustments, and operational efficiency.",
        "date": "24 Oct 2024",
        "dateTime": "2024-10-24T08:12:06.000Z"
      },
      {
        "href": "/blog-post/why-selling-on-markaz-makes-more-sense-than-selling-on-daraz",
        "slug": "why-selling-on-markaz-makes-more-sense-than-selling-on-daraz",
        "imgSrc": "/blog-images/66bcfd112e362cdeee28b27d_6308c2ee5492265e454c5ef4_Slide15.webp",
        "badge": "Company",
        "title": "Why Selling on Markaz Makes More Sense Than Selling on Daraz?",
        "summary": "Unveil why Markaz beats Daraz for sellers. Discover the advantages that make it the preferred choice.",
        "date": "22 Oct 2024",
        "dateTime": "2024-10-22T12:45:33.000Z"
      },
      {
        "href": "/blog-post/brand-identity",
        "slug": "brand-identity",
        "imgSrc": "/blog-images/66bcfa821b53fa96fa992285_635f85b0f95dcc6b873d3005_6_Ways_to_Design_Brand_Identity_to_Stand_Out_From_the_Competition.webp",
        "badge": "Company",
        "title": "6 Ways to Design Brand Identity to Stand Out From the Competition",
        "summary": "Discover 6 effective ways to design a standout brand identity! Learn key strategies for visual elements, messaging, and audience connection.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/ease-of-doing-business",
        "slug": "ease-of-doing-business",
        "imgSrc": "/blog-images/66bcfaa8018a71e6322fed99_637837acd6003153719e6fd7_Top_5_Ways_Tech_Has_Made_Ease_of_Doing_Business.webp",
        "badge": "Company",
        "title": "Best 5 Ways Tech Has Made Ease of Doing Business",
        "summary": "Discover the top 5 ways technology has simplified business operations, enhancing efficiency, communication, and customer engagement for success.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T08:18:07.000Z"
      },
      {
        "href": "/blog-post/facebook-page-for-business",
        "slug": "facebook-page-for-business",
        "imgSrc": "/blog-images/66bcfab02b77757c47ca6b41_6389d85bbc615a156d371000_How_to_create_a_new_Facebook_Page_for_Business__Ultimate_Guide_.webp",
        "badge": "Company",
        "title": "How to create a new Facebook Page for Business (Ultimate Guide)",
        "summary": "Facebook business pages can be created easily and can be customized with pictures, page roles, and business hours.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T08:18:07.000Z"
      },
      {
        "href": "/blog-post/llc-or-dba",
        "slug": "llc-or-dba",
        "imgSrc": "/blog-images/66bcfc991ec10457843591a9_635f84f68045a50ff03242e9_LLC_or_DBA__Differences_and_Benefits_Explained.webp",
        "badge": "Company",
        "title": "LLC or DBA? Differences and Benefits Explained",
        "summary": "Explore the key differences between LLCs and DBAs, including liability protection and tax benefits, to determine the best choice for your business.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/paise-kamane-wala-app-pakistani",
        "slug": "paise-kamane-wala-app-pakistani",
        "imgSrc": "/blog-images/66bcfcc75d89059c41356d7d_666d41a8caa03a8e17df9041_paise_kamane_wala_app_pakistani.webp",
        "badge": "Company",
        "title": "Paise Kamane Wala App Pakistani (Markaz Review)",
        "summary": "Markaz App se ghar baithe paise kamaein! Social reselling platform. Koi investment nahin. Flexible hours.",
        "date": "27 Sep 2024",
        "dateTime": "2024-09-27T10:28:06.000Z"
      }
    ]
  },
  {
    "heading": "Books",
    "viewAllHref": "/blog-post/category/books",
    "viewAllCount": 14,
    "cards": [
      {
        "href": "/blog-post/art-supplies-and-stationery-for-beginners",
        "slug": "art-supplies-and-stationery-for-beginners",
        "imgSrc": "/blog-images/art-supplies-and-stationery-for-beginners.png",
        "badge": "Books",
        "title": "Starting to Draw or Paint? The Beginner's Art Supply Guide for Pakistan",
        "summary": "The art supplies actually worth buying as a beginner — sketching, watercolour and calligraphy starter kits without overspending, all with COD across Pakistan.",
        "date": "13 Jul 2026",
        "dateTime": "2026-07-13T09:00:00.000Z"
      },
      {
        "href": "/blog-post/study-skills-books-and-exam-preparation-guide",
        "slug": "study-skills-books-and-exam-preparation-guide",
        "imgSrc": "/blog-images/study-skills-books-and-exam-preparation-guide.png",
        "badge": "Books",
        "title": "How Toppers Study: Books and Techniques for Exam Season in Pakistan",
        "summary": "Study techniques that survive exam season — spaced repetition, past-paper strategy and the learning books and stationery that support them, with COD delivery.",
        "date": "12 Jul 2026",
        "dateTime": "2026-07-12T09:00:00.000Z"
      },
      {
        "href": "/blog-post/best-biographies-and-autobiographies-to-read",
        "slug": "best-biographies-and-autobiographies-to-read",
        "imgSrc": "/blog-images/best-biographies-and-autobiographies-to-read.png",
        "badge": "Books",
        "title": "The Best Biographies and Autobiographies to Read in Pakistan",
        "summary": "From Shahab Nama to sports and science lives — the biographies worth your shelf space, and where to buy them online in Pakistan with cash on delivery.",
        "date": "11 Jul 2026",
        "dateTime": "2026-07-11T09:00:00.000Z"
      },
      {
        "href": "/blog-post/urdu-short-stories-manto-and-beyond",
        "slug": "urdu-short-stories-manto-and-beyond",
        "imgSrc": "/blog-images/urdu-short-stories-manto-and-beyond.png",
        "badge": "Books",
        "title": "Manto and Beyond: The Urdu Short Story Collections Everyone Should Read",
        "summary": "Saadat Hasan Manto, Ismat Chughtai, Krishan Chander and the afsana tradition — the short story collections that define Urdu prose, with COD across Pakistan.",
        "date": "10 Jul 2026",
        "dateTime": "2026-07-10T09:00:00.000Z"
      },
      {
        "href": "/blog-post/best-books-on-pakistan-history-and-politics",
        "slug": "best-books-on-pakistan-history-and-politics",
        "imgSrc": "/blog-images/best-books-on-pakistan-history-and-politics.png",
        "badge": "Books",
        "title": "The Best Books on Pakistan's History and Politics",
        "summary": "From Jinnah of Pakistan to Shahab Nama — the books that explain how Pakistan came to be and how it works, with COD delivery from the History shelf on Markaz.",
        "date": "3 Jul 2026",
        "dateTime": "2026-07-03T13:30:00.000Z"
      },
      {
        "href": "/blog-post/how-to-build-a-reading-habit-in-pakistan",
        "slug": "how-to-build-a-reading-habit-in-pakistan",
        "imgSrc": "/blog-images/how-to-build-a-reading-habit-in-pakistan.png",
        "badge": "Books",
        "title": "How to Actually Build a Reading Habit (When Your Phone Is Right There)",
        "summary": "A practical system for reading more books in Pakistan — the 10-page rule, phone-distance tricks, what to read first, and building a shelf with COD delivery.",
        "date": "3 Jul 2026",
        "dateTime": "2026-07-03T13:00:00.000Z"
      },
      {
        "href": "/blog-post/essential-islamic-books-for-every-home",
        "slug": "essential-islamic-books-for-every-home",
        "imgSrc": "/blog-images/essential-islamic-books-for-every-home.png",
        "badge": "Books",
        "title": "Essential Islamic Books for Every Pakistani Home",
        "summary": "Seerah, hadith collections, tafseer and Islamic books for kids — building a home library of the essentials, delivered with COD across Pakistan.",
        "date": "3 Jul 2026",
        "dateTime": "2026-07-03T12:30:00.000Z"
      },
      {
        "href": "/blog-post/urdu-poetry-books-guide-jaun-elia-and-beyond",
        "slug": "urdu-poetry-books-guide-jaun-elia-and-beyond",
        "imgSrc": "/blog-images/urdu-poetry-books-guide-jaun-elia-and-beyond.png",
        "badge": "Books",
        "title": "Jaun Elia and Beyond: The Urdu Poetry Books Worth Owning",
        "summary": "From Jaun Elia's Shayad to Faiz, Ghalib and Parveen Shakir — the Urdu poetry collections every shelf needs, and where to buy them online in Pakistan.",
        "date": "3 Jul 2026",
        "dateTime": "2026-07-03T12:00:00.000Z"
      }
    ]
  },
  {
    "heading": "Case Study",
    "viewAllHref": null,
    "viewAllCount": null,
    "cards": [
      {
        "href": "/blog-post/online-jobs-in-pakistan",
        "slug": "online-jobs-in-pakistan",
        "imgSrc": "/blog-images/66bcfcb8d6da9f5ded960ff2_666d2fd216a6a4fb69688f23_Online_Jobs_in_Pakistan_Find_Remote_Work___Earn_From_Home.webp",
        "badge": "Case Study",
        "title": "Online Jobs in Pakistan: Work & Earn From Home (2026)",
        "summary": "Explore the thriving world of online jobs in Pakistan! Find work-from-home & freelance opportunities for 2024!",
        "date": "5 Oct 2024",
        "dateTime": "2024-10-05T06:21:41.000Z"
      },
      {
        "href": "/blog-post/buyer-persona-definition",
        "slug": "buyer-persona-definition",
        "imgSrc": "/blog-images/66bcfa89dcf16d7f6ceec240_632aff2c2979e1f704546015_Slide8.webp",
        "badge": "Case Study",
        "title": "What is a Buyer Persona and How Do You Build One?",
        "summary": "A buyer persona is a semi-fictional representation of your ideal customer, based on market research and real data.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/diversify-products",
        "slug": "diversify-products",
        "imgSrc": "/blog-images/diversify-products.png",
        "badge": "Case Study",
        "title": "Why Diversify Products? Economies of Scope Explained",
        "summary": "Diversifying your products can be a cost-effective way to improve your business.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/lean-thinking",
        "slug": "lean-thinking",
        "imgSrc": "/blog-images/66bcfc97d289c30661e2b3bd_6378290a03cd69f341d78a6f_How_Lean_Thinking_Can_Benefit_Your_Business.webp",
        "badge": "Case Study",
        "title": "How Lean Thinking Can Benefit Your Business",
        "summary": "Discover how lean thinking can streamline your business processes, reduce waste, and enhance efficiency for sustainable growth and success.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/impact-of-inflation",
        "slug": "impact-of-inflation",
        "imgSrc": "/blog-images/66bcfc9281e2078a497a087b_637837898d9dda9549c4916e_Tips_And_Advice_On_Managing_The_Impact_Of_Inflation_On_Your_Small_Business.webp",
        "badge": "Case Study",
        "title": "Tips And Advice On Managing The Impact Of Inflation On Your Small Business",
        "summary": "Don't let inflation impact your small business -- read these tips for ways to mitigate its effects!",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/market-trends",
        "slug": "market-trends",
        "imgSrc": "/blog-images/66bcfca759fad8f972d6c5c3_6378355dfaa8741ea5d95483_Market_Trends_all_Entrepreneurs_Should_Know.webp",
        "badge": "Case Study",
        "title": "Market Trends all Entrepreneurs Should Know",
        "summary": "Stay ahead with vital market trends for entrepreneurs. Gain insights for informed business decisions.",
        "date": "27 Sep 2024",
        "dateTime": "2024-09-27T11:08:13.000Z"
      },
      {
        "href": "/blog-post/mobile-payment",
        "slug": "mobile-payment",
        "imgSrc": "/blog-images/66bcfca98e44188f35d386b0_63783578ace033f5ce01f082_Mobile_Payments_in_Pakistan__Everything_You_Need_to_Know.webp",
        "badge": "Case Study",
        "title": "Mobile Payments in Pakistan: Everything You Need to Know",
        "summary": "Secure and convenient mobile payments in Pakistan: everything you need to know for your business or personal needs.",
        "date": "27 Sep 2024",
        "dateTime": "2024-09-27T11:08:13.000Z"
      },
      {
        "href": "/blog-post/women-owned-businesses",
        "slug": "women-owned-businesses",
        "imgSrc": "/blog-images/66bcfd12b27401e74e21dbb6_6378373496fd6b4fd4699b9a_The_Importance_Of_Women_owned_businesses_For_Pakistan_s_Economy.webp",
        "badge": "Case Study",
        "title": "The Importance Of Women owned businesses For Pakistan's Economy",
        "summary": "The Importance Of Women owned businesses For Pakistan's Economy.",
        "date": "27 Sep 2024",
        "dateTime": "2024-09-27T10:28:06.000Z"
      }
    ]
  },
  {
    "heading": "Product",
    "viewAllHref": null,
    "viewAllCount": null,
    "cards": [
      {
        "href": "/blog-post/best-slippers-for-men-in-pakistan",
        "slug": "best-slippers-for-men-in-pakistan",
        "imgSrc": "/blog-images/66bcfa7a-best-slippers-for-men-in-pakistan-for-24.jpeg",
        "badge": "Product",
        "title": "20 Best Slippers for Men in Pakistan for 2026",
        "summary": "Find men's slippers that balance comfort and style, ideal for lounging or stepping out in fashion.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/developing-new-products",
        "slug": "developing-new-products",
        "imgSrc": "/blog-images/66bcfa90c6c2c023a3691b5f_637836f5ace03372cf020107_The_7_Key_Steps_to_Product_Development.webp",
        "badge": "Product",
        "title": "The 7 Key Steps to Product Development",
        "summary": "Developing a new product isn't easy, but with the right resources and guidance, you can make it happen.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/find-a-supplier",
        "slug": "find-a-supplier",
        "imgSrc": "/blog-images/66bcfab47665872e3632a247_63035d5c1957b6b6a98f4804_Slide12.webp",
        "badge": "Product",
        "title": "How to Find a Supplier for Your Product",
        "summary": "Find a reliable product supplier. Streamline sourcing with essential steps for successful partnerships.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T08:18:07.000Z"
      },
      {
        "href": "/blog-post/inventory-optimization",
        "slug": "inventory-optimization",
        "imgSrc": "/blog-images/66bcfc9504d7a23addb63420_632af476cb33b228f596f3d2_Slide2.webp",
        "badge": "Product",
        "title": "5 Reasons Why Regular Inventory Optimization Is Important",
        "summary": "Discover 5 key reasons why regular inventory optimization is vital for improving cash flow, customer satisfaction, and operational efficiency.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/best-nose-rings-in-pakistan",
        "slug": "best-nose-rings-in-pakistan",
        "imgSrc": "/blog-images/66bcfa738fbd19ca1bdcb42e_6530bb3c19fe0366b3a80583_30_Best_Nose_Rings_in_Pakistan_for_2024.webp",
        "badge": "Product",
        "title": "30 Best Nose Rings In Pakistan",
        "summary": "Explore Pakistan's top 30 nose rings, blending traditional and contemporary styles in our curated selection",
        "date": "26 Sep 2024",
        "dateTime": "2024-09-26T09:00:51.000Z"
      },
      {
        "href": "/blog-post/best-pakistani-dupattas-for-women-in-pakistan",
        "slug": "best-pakistani-dupattas-for-women-in-pakistan",
        "imgSrc": "/blog-images/66bcfa761b53fa96fa991866_6530c0d94f1e4949332efc9b_Best_Pakistani_Dupattas_for_Women_in_Pakistan.webp",
        "badge": "Product",
        "title": "40 Best Pakistani Dupattas for Women in Pakistan",
        "summary": "Explore diverse Pakistani Dupattas at Markaz, perfect for traditional or elegant outfits.",
        "date": "26 Sep 2024",
        "dateTime": "2024-09-26T09:00:51.000Z"
      },
      {
        "href": "/blog-post/accounts-receivables-definition",
        "slug": "accounts-receivables-definition",
        "imgSrc": "/blog-images/accounts-receivables-definition.png",
        "badge": "Product",
        "title": "Accounts Receivables Definition and Explanation for Online Sellers",
        "summary": "Understanding what constitutes an account receivable can help determine which payment methods are best for business.",
        "date": "26 Sep 2024",
        "dateTime": "2024-09-26T09:00:51.000Z"
      }
    ]
  },
  {
    "heading": "Growth",
    "viewAllHref": null,
    "viewAllCount": null,
    "cards": [
      {
        "href": "/blog-post/cro-strategy",
        "slug": "cro-strategy",
        "imgSrc": "/blog-images/66bcfa8b-how-to-develop-a-cro-strategy-to-grow-your-online-business.jpeg",
        "badge": "Growth",
        "title": "How to Develop a CRO Strategy to Grow Your Online Business",
        "summary": "Learn how to develop a Conversion Rate Optimization (CRO) strategy to boost your online business! Discover tips to enhance user experience and drive sales.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/business-plan",
        "slug": "business-plan",
        "imgSrc": "/blog-images/66bcfa87-how-to-write-a-perfect-business-plan-in-9-steps.jpeg",
        "badge": "Growth",
        "title": "How to Write a Perfect Business Plan in 9 Steps",
        "summary": "Craft the perfect business plan in 9 steps. Roadmap to success.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/best-way-to-organize-a-warehouse",
        "slug": "best-way-to-organize-a-warehouse",
        "imgSrc": "/blog-images/66bcfa7d-slide2.jpeg",
        "badge": "Growth",
        "title": "What is the Best Way to Organize A Warehouse",
        "summary": "Optimize your warehouse's efficiency with the ultimate organization method. Streamline operations today.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T09:46:00.000Z"
      },
      {
        "href": "/blog-post/earn-money-from-youtube-views",
        "slug": "earn-money-from-youtube-views",
        "imgSrc": "/blog-images/66bcfaa2de40b67c3ad84c22_64eef5fb3ef9727944d68017_Unlocking_the_Secrets_How_to_Earn_Money_from_YouTube_Views_in_2023.webp",
        "badge": "Growth",
        "title": "How to Earn Money from YouTube Views in Pakistan (2026)",
        "summary": "Maximize Your Earnings: Monetizing YouTube Views Through Advertisements for Lucrative Online Income",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T08:18:07.000Z"
      },
      {
        "href": "/blog-post/instagram-followers",
        "slug": "instagram-followers",
        "imgSrc": "/blog-images/66bcfc94d0cc3f88828a6a2d_630cad2b7ce71708f6e597bd_Slide4.webp",
        "badge": "Growth",
        "title": "8 Ways to Grow on Instagram and Increase Your Followers",
        "summary": "Unleash your potential, gain followers, and experience the thrill of success with 8 powerful strategies.",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      },
      {
        "href": "/blog-post/growth-tool-for-online-selling",
        "slug": "growth-tool-for-online-selling",
        "imgSrc": "/blog-images/66bcfac14e958ad02600142a_63036c7038e59e206f2746c7_Slide5.webp",
        "badge": "Growth",
        "title": "How to Use Emotional Persuasion as a Growth Tool for Online Selling",
        "summary": "Unlock selling growth: emotional persuasion strategies to engage customers deeply. Master the art!",
        "date": "28 Sep 2024",
        "dateTime": "2024-09-28T07:10:07.000Z"
      }
    ]
  }
];
