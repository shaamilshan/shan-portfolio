/**
 * Portfolio projects — the single place to edit work content.
 *
 * Anything set to `null` shows up on the site as a visible [TBD] marker,
 * so nothing unverified slips through. Replace before launch.
 *
 * Fields
 *   slug       URL id, used for /work/:slug case-study pages later
 *   name       Project name
 *   summary    One or two sentences — what it is and who it's for
 *   year       e.g. '2024' (null = TBD)
 *   role       Your exact contribution, e.g. 'UI/UX design, frontend' (null = TBD)
 *   tags       Short category labels
 *   image      Path to a real screenshot in /public, e.g. '/work/zellyo.jpg' (null = placeholder box)
 *   link       Live URL, if public
 *   featured   (unused) — projects with a caseStudy are shown as large cards automatically
 *   caseStudy  Case-study sections (see Zellyo). Projects with one appear in the “Case studies” group;
 *              without one they appear in “more from the sketchbook”.
 *   tone       Accent colour for this project: sun | mint | blush | sky
 */
export const projects = [
  {
    slug: 'zellyo',
    name: 'Zellyo',
    summary: 'A no-code e-commerce platform helping small brands launch online stores without technical complexity.',
    year: '2026',
    role: 'Co-founder · Product Design',
    tags: ['Product Design', 'Co-founder', 'E-commerce', 'SaaS'],
    image: '/work/zellyo-hero.jpg',
    link: 'https://zellyo.in/',
    featured: true,
    tone: 'sun',
    /*
     * Case study: a list of sections, each a list of blocks.
     * A block is a string (paragraph) or { lead } { subheading } { list } { items } { note } { stat } { gallery } { phones } { links } { chips }.
     * See src/pages/CaseStudy.jsx. Sections with no blocks are hidden.
     */
    caseStudy: {
      type: 'E-commerce SaaS',
      sections: [
        {
          title: 'Overview',
          blocks: [
            { lead: 'A no-code store builder for people who want to sell online, without the technical work.' },
            'Zellyo is a no-code e-commerce store builder designed to help small businesses, independent creators and emerging brands launch and manage an online store without needing technical knowledge or a large upfront budget.',
            'It uses a template-based approach: choose a storefront design, add products and business details, customise the store, and start selling without building a website from scratch.',
            { chips: ['Small businesses', 'Independent creators', 'Early-stage brands'] },
          ],
        },
        {
          title: 'The idea',
          blocks: [
            'The idea came from a problem we kept seeing while working with clients at Zenorix. Many small businesses and people starting their own brands wanted to sell online, but a proper e-commerce website often felt out of reach.',
            'Platforms like Shopify and WordPress come with a learning curve, ongoing costs and technical setup. A fully custom store can be even more expensive, usually needing a developer or an agency.',
            { subheading: 'The problem we wanted to address' },
            {
              items: [
                { title: 'High starting cost', text: 'A custom-built online store can be expensive for a new or small business.' },
                { title: 'Learning curve', text: 'Traditional platforms can feel complicated for people new to e-commerce.' },
                { title: 'Technical dependency', text: 'Some setups need developers for implementation, changes or maintenance.' },
                { title: 'Too many decisions', text: 'New entrepreneurs need a straightforward path to launch, not a stack of tools to assemble first.' },
              ],
            },
            { note: 'The opportunity: a simpler, more approachable store-building experience that lets small brands focus on their products and customers instead of the technical work of launching a website.' },
          ],
        },
        {
          title: 'My role',
          blocks: [
            'I’m a co-founder of Zellyo. My main contribution has been product design and shaping the overall concept: defining what Zellyo should solve, who it should serve, and how starting an online store could feel more accessible.',
            {
              list: [
                'Co-founded the product and helped shape its original concept.',
                'Identified the needs and barriers faced by small and early-stage brands.',
                'Helped define the target audience and product direction.',
                'Contributed to product design and the intended user experience.',
                'Worked towards making store creation accessible to people without technical knowledge.',
                'Collaborated with my co-founder and the Zenorix team responsible for development.',
              ],
            },
            { note: 'Development and implementation were handled by my co-founder and the Zenorix development team. This case study covers my product and design contribution.' },
          ],
        },
        {
          title: 'Design intent',
          blocks: [
            'The central intent was to reduce friction for someone launching their first online store. The experience should feel approachable to a person who has never used an e-commerce platform, guiding them through setting up the store, adding products, choosing a design, configuring payments and publishing.',
            'Templates are key to that: they give people a starting point instead of asking them to make every design and technical decision themselves.',
            { subheading: 'Experience principles' },
            {
              items: [
                { title: 'Accessible', text: 'No coding knowledge needed to get started.' },
                { title: 'Guided', text: 'Store setup should always make the next step clear.' },
                { title: 'Practical', text: 'Focus on the features a small brand needs to start selling.' },
                { title: 'Approachable', text: 'Never intimidating or overly technical.' },
                { title: 'Flexible', text: 'Room for owners to make the storefront feel like their own brand.' },
              ],
            },
          ],
        },
        {
          title: 'Product experience',
          blocks: [
            'Zellyo offers a guided route from first setup to a published storefront. Today the product covers:',
            {
              items: [
                { title: 'Store setup', text: 'Store name, business details, currency, preferences and customer-facing contact information.' },
                { title: 'Products & catalogue', text: 'Products, images, prices, stock, variants, categories and collections.' },
                { title: 'Templates & customisation', text: 'Ready-made themes with editable colours, fonts, sections, pages and layout, plus a live designer with desktop, tablet and mobile previews.' },
                { title: 'Checkout & payments', text: 'A checkout flow with options including Razorpay, Cashfree, Stripe, cash on delivery and manual payments.' },
                { title: 'Orders & customers', text: 'Order tracking and statuses, invoices, customer accounts, saved addresses, wishlists and order history.' },
                { title: 'Growth tools', text: 'Discounts, reviews, blogs, SEO pages, sales reports, customer insights and abandoned-cart tracking.' },
              ],
            },
            { note: 'Feature descriptions are based on zellyo.in. Some features and payment options vary by plan and account setup.' },
          ],
        },
        {
          title: 'Screens',
          blocks: [
            'Screens from the public Zellyo website.',
            {
              gallery: [
                { src: '/work/zellyo-what.jpg', caption: 'What is Zellyo' },
                { src: '/work/zellyo-features.jpg', caption: 'Core features' },
                { src: '/work/zellyo-pricing.jpg', caption: 'Pricing plans' },
                { src: '/work/zellyo-mobile.jpg', caption: 'Homepage on mobile', mobile: true },
              ],
            },
          ],
        },
        {
          title: 'Stores built with Zellyo',
          blocks: [
            'Real stores running on Zellyo today, each one built from Zellyo’s templates and storefront tools.',
            {
              gallery: [
                { src: '/work/store-zeoul.jpg', caption: 'Zeoul Store: stationery & accessories' },
                { src: '/work/store-malabis.jpg', caption: 'Malabis Fashions: ladies’ wear' },
                { src: '/work/store-jfman.jpg', caption: 'JFMAN: men’s fashion' },
              ],
            },
            {
              phones: [
                { src: '/work/store-zeoul-mobile.jpg', caption: 'Zeoul on mobile' },
                { src: '/work/store-malabis-mobile.jpg', caption: 'Malabis on mobile' },
                { src: '/work/store-jfman-mobile.jpg', caption: 'JFMAN on mobile' },
              ],
            },
            {
              links: [
                { label: 'zeoulstore.in', url: 'https://www.zeoulstore.in/' },
                { label: 'malabisfashions.com', url: 'https://www.malabisfashions.com/' },
                { label: 'jfman.online', url: 'https://www.jfman.online/' },
              ],
            },
          ],
        },
        {
          title: 'Development',
          blocks: [
            'Zellyo was a collaborative product effort. The concept and product direction were shaped around the needs of small businesses, while my co-founder and the Zenorix development team built the platform and its functionality.',
          ],
        },
        {
          title: 'Where it is now',
          blocks: [
            'Launched in 2026, Zellyo is live at zellyo.in.',
            { stat: { value: '500+', label: 'registered users on the platform' } },
          ],
        },
      ],
    },
  },
  {
    slug: 'mrfone',
    name: 'MrFone',
    summary: 'Website for MrFone, a smartphone store in Koduvally, Kerala. It presents the store, its services and customer trust, with WhatsApp, calls and directions one tap away.',
    year: '2026',
    role: 'Design & development',
    tags: ['Web design', 'Frontend', 'Local business'],
    image: '/work/mrfone-hero.jpg',
    link: 'https://www.mrfone.in/',
    featured: true,
    tone: 'sky',
    caseStudy: {
      type: 'Business website',
      sections: [
        {
          title: 'Overview',
          blocks: [
            { lead: 'A website for a local smartphone store, built around one idea: trust.' },
            'MrFone is a smartphone store in Koduvally, Kerala, selling premium and budget phones, handling exchanges, and offering accessories and protection. Buying a phone, especially a pre-owned one or an exchange, depends on trusting the seller, so the website needed to earn that trust quickly and make it easy to get in touch.',
            { chips: ['Local retail', 'Single-page site', 'Responsive'] },
          ],
        },
        {
          title: 'My role',
          blocks: [
            'As MrFone’s graphic designer, I already knew the brand well, so I designed and developed the whole website myself, from structure and visual design to the final responsive build.',
            {
              list: [
                'Planned the page structure and the order the story is told in.',
                'Designed the visual style, layout and typography.',
                'Built the responsive frontend.',
                'Connected one-tap WhatsApp and call actions, Google Maps directions and an Instagram feed.',
                'Deployed the site on Vercel.',
              ],
            },
          ],
        },
        {
          title: 'The brief',
          blocks: [
            'MrFone had never had a website. They wanted a showcase site: somewhere to present the store, the brand and the trust they’d built with customers, and point people to the shop.',
            {
              items: [
                { title: 'Build trust fast', text: 'Show that devices are genuine and deals are transparent, before a visitor ever walks in.' },
                { title: 'Make contact effortless', text: 'Most customers want to ask about a phone right away, so WhatsApp and calling had to be one tap from anywhere.' },
                { title: 'Bring people to the store', text: 'Clear address, opening hours and directions to turn visits into footfall.' },
              ],
            },
          ],
        },
        {
          title: 'Page structure',
          blocks: [
            'The site is a single scrolling page with numbered sections, so it reads like a short story: what MrFone is, proof that people trust it, why it’s different, what it offers, and how to get there.',
            {
              items: [
                { title: 'Hero', text: 'The store’s promise with Visit Store and WhatsApp actions up front.' },
                { title: 'The experience', text: 'The showroom, with location and opening hours.' },
                { title: 'Happy customers', text: 'A carousel of real customers, plus the latest posts from Instagram.' },
                { title: 'Customer voices', text: 'Testimonials naming the phone each person bought.' },
                { title: 'Why MrFone', text: 'Six promises: genuine devices, quality checks, pricing, exchange, transparency and after-sale support.' },
                { title: 'Services, about & find us', text: 'Exchange, buy & sell, accessories and protection, then the store’s story, contact details and a directions link.' },
              ],
            },
          ],
        },
        {
          title: 'Design decisions',
          blocks: [
            'Being their graphic designer meant I had full creative freedom. Every design decision on the site is my own.',
            {
              list: [
                'Trust first: social proof and the store’s promises come before the list of services.',
                'Contact is never more than one tap away, with WhatsApp in the navigation and repeated through the page.',
                'Numbered, editorial section headings to give a simple one-pager a clear rhythm.',
                'Real store and customer photos instead of stock imagery.',
              ],
            },
          ],
        },
        {
          title: 'Screens',
          blocks: [
            {
              gallery: [
                { src: '/work/mrfone-customers.jpg', caption: 'Real customers, real trust' },
                { src: '/work/mrfone-why.jpg', caption: 'Why MrFone: six promises' },
                { src: '/work/mrfone-services.jpg', caption: 'Services' },
                { src: '/work/mrfone-store.jpg', caption: 'Visit the store' },
                { src: '/work/mrfone-mobile.jpg', caption: 'Hero on mobile', mobile: true },
              ],
            },
          ],
        },
        {
          title: 'Built with',
          blocks: [
            { chips: ['React', 'Vite', 'Tailwind CSS', 'Vercel'] },
          ],
        },
        {
          title: 'Outcome',
          blocks: [
            'Launched in 2026, the site is live at mrfone.in. It’s MrFone’s first website.',
          ],
        },
      ],
    },
  },
  {
    slug: 'bm-aesthetique',
    name: 'BM Aesthetique',
    summary: 'Online store for BM Aesthetique, a skincare brand selling sunscreens and serums. A Zenorix project.',
    year: '2025',
    role: 'UI design',
    tags: ['UI design', 'Figma', 'E-commerce', 'Zenorix'],
    image: '/work/bmaesthetique.jpg',
    link: 'https://www.bmaesthetique.com/',
    featured: false,
    tone: 'blush',
    caseStudy: {
      type: 'E-commerce UI',
      sections: [
        {
          title: 'Overview',
          blocks: [
            { lead: 'A calm, editorial storefront for a science-led skincare brand.' },
            'BM Aesthetique is a skincare brand based in Coimbatore, selling sunscreens and serums made for different skin types. The online store needed to feel premium and trustworthy, closer to a beauty editorial than a busy marketplace, while still making it quick to browse, save and buy.',
            { chips: ['Skincare', 'E-commerce', 'Zenorix project'] },
          ],
        },
        {
          title: 'My role',
          blocks: [
            'I designed the entire store UI in Figma as part of a Zenorix project: every page, from the homepage to checkout, plus the visual style and components behind them.',
            {
              list: [
                'Designed every page of the store, including the homepage, product pages, cart and checkout.',
                'Shaped the homepage section flow, from hero to footer.',
                'Designed the product cards, with wishlist and quick-add actions.',
                'Set the typography, spacing and component style used across the store.',
                'Designed the reviews, contact and FAQ sections.',
              ],
            },
            { chips: ['Figma'] },
            { note: 'Development was handled by the Zenorix team. This case study covers my UI design work.' },
          ],
        },
        {
          title: 'Design direction',
          blocks: [
            {
              items: [
                { title: 'Editorial type', text: 'Heavy sans-serif headings with one serif-italic word (“Our Premium Skin Care Range”, “Where Science Meets Care”) to give a clinical brand a touch of luxury.' },
                { title: 'Products first', text: 'Clean white cards with large product photography, short benefit lines and clear pricing, so the range reads at a glance.' },
                { title: 'Warm reviews', text: 'Tilted, colourful review cards break the calm white layout and make customer voices feel human.' },
                { title: 'Consistent rhythm', text: 'Every section opens with the same pill label (Our Products, Our Brand Story, Rating & Reviews), so the long page stays easy to scan.' },
              ],
            },
          ],
        },
        {
          title: 'Page structure',
          blocks: [
            {
              items: [
                { title: 'Video hero', text: 'A full-width brand film framed in a rounded card, with an offer bar above the navigation.' },
                { title: 'Product range', text: 'Sunscreens and serums in a four-up grid, with wishlist and add-to-bag on every card.' },
                { title: 'Brand story', text: '“Where Science Meets Care”: the brand’s philosophy beside a lifestyle product shot.' },
                { title: 'Reviews, contact & FAQ', text: 'A review carousel, a contact form with location details, a map and frequently asked questions.' },
              ],
            },
          ],
        },
        {
          title: 'Homepage',
          blocks: [
            {
              gallery: [
                { src: '/work/bm-products.jpg', caption: 'Product range' },
                { src: '/work/bm-story.jpg', caption: 'Brand story' },
                { src: '/work/bm-reviews.jpg', caption: 'Rating & reviews' },
                { src: '/work/bm-contact.jpg', caption: 'Get in touch' },
              ],
            },
          ],
        },
        {
          title: 'Shopping flow',
          blocks: [
            'Beyond the homepage, I designed every step of buying: finding a product, deciding, paying and following the order.',
            {
              items: [
                { title: 'Collections', text: 'Filters by category, price, rating and availability, with sorting and the same product cards as the homepage.' },
                { title: 'Product page', text: 'Image gallery, star rating, price with discount badge, quantity, and Add to Cart / Buy Now side by side.' },
                { title: 'Cart', text: 'Including a friendly empty state that points people back to the products.' },
                { title: 'Checkout', text: 'Delivery address, Razorpay or cash on delivery, vouchers and a sticky order summary on one screen.' },
                { title: 'Order tracking', text: 'A single focused card: enter an order number, see its status.' },
              ],
            },
            {
              gallery: [
                { src: '/work/bm-collections.jpg', caption: 'Collections with filters' },
                { src: '/work/bm-product.jpg', caption: 'Product page' },
                { src: '/work/bm-cart.jpg', caption: 'Cart, empty state' },
                { src: '/work/bm-checkout.jpg', caption: 'Checkout' },
                { src: '/work/bm-track.jpg', caption: 'Track your order' },
              ],
            },
            {
              phones: [
                { src: '/work/bm-mobile.jpg', caption: 'Product range on mobile' },
                { src: '/work/bm-product-mobile.jpg', caption: 'Product page on mobile' },
              ],
            },
          ],
        },
        {
          title: 'Outcome',
          blocks: ['Launched in 2025, the store is live at bmaesthetique.com.'],
        },
      ],
    },
  },
  {
    slug: 'orgic',
    name: 'Orgic',
    summary: 'Website for Orgic, an organic laundry and cleaning brand, introducing its plant-based products, why they’re safer, and the full product range.',
    year: '2025',
    role: 'Design & development',
    tags: ['Web design', 'Frontend', 'Brand website'],
    image: '/work/orgic.jpg',
    link: 'https://www.orgic.in/',
    featured: false,
    tone: 'mint',
  },
]
