export const BLOG_POSTS = [
  {
    id: 'd2c-meta-capi-campaign-workflow',
    slug: 'scaling-d2c-with-meta-capi-reels',
    title: 'A D2C Campaign Workflow for Meta Ads and Server-Side Measurement',
    excerpt: 'A practical overview of server-side event measurement and creative testing for ecommerce campaigns.',
    date: 'Oct 24, 2026',
    author: 'Growth Team',
    category: 'Paid Ads',
    readTime: '6 min read',
    tags: ['Paid Ads', 'Meta CAPI', 'Social Media'],
    content: `Browser and platform changes can affect campaign measurement. This guide outlines a workflow for connecting store events to ad reporting and testing creative.

### Review the measurement setup
Check which store events are sent to the ad platform, how they are matched, and where consent or platform rules limit collection. Compare event totals across systems before drawing conclusions.

### Connect store events to reporting
The Meta Conversions API can receive server-side events from an ecommerce backend. The implementation, fields, consent requirements, and matching quality depend on the store and its configuration.

### Test creative
Prepare variants with different product demonstrations, messages, and calls to action. Set a test period and budget that fit the campaign, then compare results against a defined baseline.

### Measure the results
Review spend, attributed orders, acquisition cost, and event quality together. Results vary by product, audience, budget, platform settings, and campaign period.`
  },
  {
    id: 'why-nextjs-15-crushes-core-web-vitals',
    slug: 'nextjs-15-core-web-vitals-guide',
    title: 'Core Web Vitals in E-commerce: A Next.js 15 Guide',
    excerpt: 'A guide to measuring and improving page experience on ecommerce storefronts.',
    date: 'Oct 18, 2026',
    author: 'Software Engineering',
    category: 'Local SEO',
    readTime: '8 min read',
    tags: ['Web Dev', 'Next.js', 'Local SEO'],
    content: `Page performance affects how shoppers use an online store. Core Web Vitals provide measures for loading, interaction, and layout stability.

### The Bottleneck with Legacy WordPress & Monolithic Platforms
Many online stores suffer from bloated plugins, render-blocking JavaScript bundles, and slow server response times (TTFB > 1.2s). Mobile visitors on 4G networks frequently bounce before the hero image even finishes rendering.

### The Modern Jamstack Solution: Next.js 15 App Router
Our engineering team refactored the storefront onto Next.js 15 with React Server Components (RSC):
- Server rendering can send page content before client-side scripts finish loading. The amount of JavaScript depends on the features used.
- Image formats and sizes can be selected to suit browser support and page requirements.
- Edge caching can serve static assets closer to visitors. Results depend on the hosting setup and cache configuration.

### Measure page experience
Record LCP, INP, and CLS on representative pages before and after changes. Test on the devices and network conditions your customers use. Performance and conversion results depend on the site and test conditions.`
  },
  {
    id: 'fpv-drone-real-estate-walkthroughs',
    slug: 'fpv-drones-revolutionizing-real-estate',
    title: 'The Psychology Behind FPV Drone Walkthroughs: Why Static Photos Are Dying',
    excerpt: 'How continuous indoor-to-outdoor FPV drone walkthroughs help luxury real estate listings earn stronger organic reach and qualified tour inquiries.',
    date: 'Oct 12, 2026',
    author: 'Cinematography Unit',
    category: 'Cinematography',
    readTime: '5 min read',
    tags: ['Cinematography', 'Social Media', 'Paid Ads'],
    content: `Traditional real estate listings rely on wide-angle photos that look sterile, edited, and uninspiring. Buyers cannot get a true spatial feel for a property from 2D static images.

### The Power of Continuous One-Take FPV Cinematography
Using custom-built, lightweight CineWhoop drones equipped with protected ducted propellers and stabilized 4K 10-bit cameras, our DGCA-licensed pilots fly smoothly from the driveway, through the front entrance, across living spaces, and out through the balcony over the pool in a single continuous cut.

### Why This Triggers Emotional Buying Decisions
1. True Spatial Continuity: The viewer intuitively understands room dimensions and flow.
2. Cinematic Sensation: Creates a thrilling, high-production Hollywood aesthetic that commands attention on Instagram Reels and YouTube Shorts.
3. Trust & Transparency: There are no hidden corners or deceiving angles—what you see is the actual property.

### Illustrative Scenario: Luxury Golf Course Villa Launch
- Content: One 60-second continuous 4K FPV flythrough.
- Distribution: Meta Instagram Ads targeting high-net-worth real estate investors in Delhi-NCR, Mumbai, and Dubai.
- Typical Outcomes: Stronger watch time and organic shares, more qualified private tour inquiries, and faster buyer decision-making compared with static photo carousels.`
  },
  {
    id: 'whatsapp-cloud-api-cart-recovery',
    slug: 'whatsapp-cloud-api-vs-email-retention',
    title: 'WhatsApp Cloud API and Email for Cart Recovery',
    excerpt: 'How to compare messaging channels within an ecommerce retention workflow.',
    date: 'Oct 04, 2026',
    author: 'Automation Lab',
    category: 'WhatsApp API',
    readTime: '7 min read',
    tags: ['WhatsApp API', 'AI & Automation'],
    content: `Email and messaging can play different roles in ecommerce retention. Results depend on audience, consent, message content, and delivery setup.

### Compare the channels
WhatsApp Cloud API integrations can send approved message templates and interactive replies. Available features depend on platform rules and account setup. Email remains useful for longer content and audiences who have agreed to receive it.

### Plan a follow-up workflow
Choose an event that can start a message, confirm the consent and platform requirements, and decide when to route questions to a person. Product links and payment steps depend on the store integration.

### Review the results
Compare delivery, replies, checkout activity, and opt-outs for each channel. Use campaign data from the connected systems and avoid assuming that one channel will perform better for every audience.`
  },
  {
    id: 'local-seo-google-maps-3pack-blueprint',
    slug: 'local-seo-google-maps-3pack-blueprint',
    title: 'Improving Visibility in the Google Local 3-Pack: A Local Search Guide',
    excerpt: 'A practical framework to improve Google Maps visibility, increase inbound calls, and compete more effectively locally.',
    date: 'Sep 28, 2026',
    author: 'Local Search Lead',
    category: 'Local SEO',
    readTime: '6 min read',
    tags: ['Local SEO', 'Paid Ads'],
    content: `Google Business Profile information can affect how a business appears in local search. Ranking and click patterns vary by query and location.

### Local search setup
Keep business name, address, and phone information accurate where listings are used. Review profile categories, service areas, photos, and landing pages. Follow the platform's rules when asking customers for reviews.

### Measure activity
Track calls, direction requests, and website visits where the profile provides those measures. Changes vary by business, query, competition, and location.`
  },
  {
    id: 'autonomous-ai-voice-agents-for-business',
    slug: 'autonomous-ai-voice-agents-for-business',
    title: 'Low-Latency Voice AI: Automating Inbound Booking Calls',
    excerpt: 'An overview of voice tools for inbound booking calls and calendar, CRM, and WhatsApp integrations.',
    date: 'Sep 20, 2026',
    author: 'AI Engineering',
    category: 'AI & Automation',
    readTime: '7 min read',
    tags: ['AI & Automation', 'WhatsApp API'],
    content: `Phone menus and staffed reception each have tradeoffs for incoming inquiries. Voice automation can be one option when a business wants to route calls or answer common questions.

### The Ultra-Low Latency Voice Pipeline
We architect real-time voice agents that sound completely natural and respond with low latency:
- Speech-to-Text (STT): Ultra-fast audio transcription with background noise cancellation.
- Language Model Core: Claude 3.5 Sonnet / GPT-4o with custom system prompts for company policies and inventory data.
- Voice Synthesis (TTS): Expressive, realistic human voices capable of natural pauses, inflections, and smooth switching between English and Hindi.

### Live Telephony & Calendar Integration
With a configured calendar or CRM integration, the voice agent can check booking availability and send a WhatsApp confirmation after an appointment is scheduled.`
  }
];
