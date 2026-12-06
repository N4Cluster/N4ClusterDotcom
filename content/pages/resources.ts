import type { Resource } from "@/components/sections/ResourceCard";

export const resources: Resource[] = [
  {
    category: "Insights",
    title: "Why merchant-owned commerce matters more than ever",
    excerpt:
      "The shift toward platform dependency has cost local businesses more than margin. Here is what reclaiming the customer relationship actually means in practice.",
    href: "/resources/merchant-owned-commerce",
    date: "2026-03-21",
    readTime: "5 min read",
    body: [
      "For the past decade, local businesses have traded ownership for convenience. Marketplace platforms promised reach, but the cost was the customer relationship itself. Today, merchants often have no idea who their customers are, what drives repeat behavior, or how to communicate with them directly.",
      "This is not just a margin problem. When a platform owns the customer, the merchant becomes a fulfillment node. Pricing, visibility, and promotion decisions are made by the platform, not the operator. Over time, this erodes the merchant's ability to build a brand, retain loyalty, or grow on their own terms.",
      "Merchant-owned commerce is the alternative. It means owning the ordering experience, the customer data, and the relationship. It means having the ability to run promotions, adjust pricing, and communicate directly without paying a toll to a third party.",
      "The shift does not require building everything from scratch. Infrastructure like N4Cluster gives merchants the tools to operate independently while still benefiting from shared logistics, neighborhood-level demand, and AI-driven growth. The difference is that the merchant stays in control.",
      "Reclaiming the customer relationship is not a trend. It is the foundation of sustainable local commerce. Businesses that own their channels today will be the ones that compound growth tomorrow.",
    ],
  },
  {
    category: "Insights",
    title: "Infrastructure versus marketplace dependency",
    excerpt:
      "Most businesses are building on top of someone else's infrastructure without realizing the long-term cost. A closer look at what independent operating leverage looks like.",
    href: "/resources/infrastructure-vs-marketplace",
    date: "2026-03-21",
    readTime: "6 min read",
    body: [
      "There is a fundamental difference between using a marketplace and building on infrastructure. A marketplace gives you access to customers, but the platform decides the terms. Infrastructure gives you the tools to build your own channel, on your own terms.",
      "Most local businesses default to marketplaces because they are easy to join. But ease of entry comes with hidden costs: commission rates that compress margins, customer data that stays with the platform, and algorithmic visibility that can change overnight.",
      "The infrastructure model is different. Instead of renting access to someone else's audience, you build your own. You own the storefront, the ordering flow, the customer data, and the brand experience. The infrastructure provider gives you the technology stack, but you keep the value.",
      "This is not about rejecting marketplaces entirely. Many businesses will continue to use them as one channel among several. The question is whether your primary revenue channel is something you own or something you rent.",
      "Independent operating leverage means having the ability to grow without increasing your dependency on a third party. It means your marketing spend builds your brand, not the platform's. It means your repeat customers come back to you, not to the marketplace.",
      "The businesses that understand this distinction early will have a structural advantage. Those that don't will find themselves paying more for less over time.",
    ],
  },
  {
    category: "Insights",
    title: "The role of orchestration in local commerce",
    excerpt:
      "Fragmented systems create invisible costs. Understanding how orchestration reduces operational friction and improves visibility across the order lifecycle.",
    href: "/resources/orchestration-in-local-commerce",
    date: "2026-03-21",
    readTime: "5 min read",
    body: [
      "Most local businesses run on a patchwork of disconnected tools: one system for orders, another for delivery, another for payments, and yet another for customer communication. Each works in isolation. None of them talk to each other.",
      "This fragmentation creates invisible costs. Orders get lost between systems. Delivery status is unclear. Customer issues take longer to resolve because information is scattered across multiple dashboards. Staff spend time on manual coordination that should be automated.",
      "Orchestration is the layer that connects everything. It sits between the merchant's storefront and the operational systems that fulfill orders. It routes orders to the right kitchen, assigns delivery to the right partner, tracks status in real time, and surfaces exceptions before they become problems.",
      "The value of orchestration is not just efficiency. It is visibility. When every order flows through a single orchestration layer, the merchant can see exactly what is happening at every stage. They can identify bottlenecks, measure performance, and make decisions based on data instead of intuition.",
      "N4Cluster is built on this principle. It connects your menu, delivery partners, payments, and customer-facing channels into a single operational flow. The result is less friction, fewer errors, and more time for merchants to focus on what they do best.",
    ],
  },
  {
    category: "Insights",
    title: "AI that supports operators instead of replacing judgment",
    excerpt:
      "AI in commerce is often oversold as automation. The more valuable application is helping operators make better decisions faster — without removing control.",
    href: "/resources/ai-for-operators",
    date: "2026-03-21",
    readTime: "4 min read",
    body: [
      "The dominant narrative around AI in commerce is automation: remove the human, let the algorithm decide. But for local businesses, fully automated decision-making is often the wrong approach. The operator knows their business, their neighborhood, and their customers better than any model.",
      "The more valuable application of AI is decision support. Instead of replacing the operator's judgment, AI should enhance it. Surface the right data at the right time. Identify patterns that are hard to see manually. Suggest actions, but let the operator decide.",
      "This is the philosophy behind N4Cluster's win-back campaigns. They look at order patterns and customer behavior to suggest which regulars to bring back. But nothing goes out without the merchant's OK. Pricing, promotions, and operations never change autonomously.",
      "The guardrail is simple: nothing goes out without the merchant's OK. And your customer data is yours — we'll send you a copy whenever you ask.",
    ],
  },
  {
    category: "Insights",
    title: "How neighborhood demand compounds over time",
    excerpt:
      "Local commerce has network effects that are often underestimated. When merchant-owned engagement replaces marketplace-driven discovery, repeat behavior changes.",
    href: "/resources/neighborhood-demand",
    date: "2026-03-21",
    readTime: "5 min read",
    body: [
      "Marketplace platforms treat every order as a new acquisition event. The customer opens the app, browses options, and the algorithm decides who gets visibility. This model benefits the platform, not the merchant.",
      "Neighborhood demand works differently. When customers order directly from a merchant's own channel, the relationship is between the customer and the business, not the customer and the platform. Repeat behavior is driven by the merchant's brand, quality, and engagement, not by algorithmic placement.",
      "This creates a compounding effect. Each satisfied direct order increases the likelihood of a repeat order. Each repeat order reduces acquisition cost. Over time, the merchant builds a base of loyal customers who come back because they want to, not because an algorithm showed them a coupon.",
      "This is the network effect that marketplaces capture for themselves. With merchant-owned infrastructure, the value stays local. The merchants grow, the neighborhood grows, and the customers get a better experience without the platform tax.",
    ],
  },
  {
    category: "Playbooks",
    title: "Designing a better local commerce stack",
    excerpt:
      "A practical framework for evaluating your current tools, identifying fragmentation, and building toward a more coherent operating infrastructure.",
    href: "/resources/local-commerce-stack",
    date: "2026-03-21",
    readTime: "8 min read",
    body: [
      "Most local businesses accumulate tools over time without a coherent strategy. A POS system chosen five years ago. A delivery integration added during the pandemic. A loyalty program from a different vendor. The result is a stack that technically works but creates friction at every seam.",
      "The first step toward a better stack is auditing what you have. List every tool involved in the order lifecycle, from the moment a customer places an order to the moment it is fulfilled and paid for. Note where data moves between systems, where manual steps are required, and where information gets lost.",
      "The second step is identifying the cost of fragmentation. How much time does staff spend on manual coordination? How often do orders fall through the cracks between systems? How much visibility do you lose because data lives in silos? These costs are often invisible but significant.",
      "The third step is defining what a coherent stack looks like for your business. The goal is not to replace everything at once. It is to identify the critical integration points where a single orchestration layer would eliminate the most friction.",
      "For most operators, the highest-value integration points are: order ingestion (bringing all channels into one flow), delivery assignment (routing to the right partner automatically), and customer communication (sending status updates without manual intervention).",
      "A platform like N4Cluster is designed to sit at these integration points. It brings ordering, delivery, and payments into a single flow, alongside the tools you already use. You keep the tools that work. You replace the manual glue with automated orchestration.",
      "The final step is measuring improvement. Track order completion rates, average fulfillment time, customer complaint frequency, and staff time spent on coordination. These metrics will tell you whether your stack is getting more coherent or more fragmented over time.",
      "Building a better stack is not a one-time project. It is an ongoing practice of reducing friction, improving visibility, and maintaining control over your operations. The businesses that invest in this practice will operate more efficiently and grow more sustainably than those that don't.",
    ],
  },
  {
    category: "Playbooks",
    title: "How to move your regulars from delivery apps to direct orders",
    excerpt:
      "Keep the apps for finding new customers. Here is a four-week plan for turning the regulars you already have into direct orders.",
    href: "/resources/move-regulars-to-direct-ordering",
    metaTitle: "Move Regulars Off Delivery Apps to Direct Orders",
    metaDescription: "Practical ways to bring regulars from delivery apps to your own ordering site: bag inserts, QR codes, rewards and more. Start this week.",
    date: "2026-12-06",
    readTime: "6 min read",
    body: [
      "By Prerana Shah, Co-founder of N4Cluster. Last updated: December 6, 2026.",
      "\"I'm building N4Cluster so restaurants can take orders directly from their regulars, without paying a commission on every sale.\"",
      "If a regular orders from you through a delivery app, you pay the app's commission every time, for a customer who already knew where to find you. Moving those customers to direct orders is the fastest way to keep more of each sale, and you can start this week.",
      { h2: "Keep the apps for discovery. Convert the regulars." },
      "Delivery apps are good at one thing: putting you in front of people who have never heard of you. That is worth paying for. It is much harder to justify the same fee on someone who orders from you every Friday. In our view, the sensible split is to let apps find new customers and to give the regulars a better way to order from you directly.",
      { h2: "Before you ask anyone to switch, make direct ordering easy" },
      "People go where ordering is easiest. Before you promote anything, order from your own site on your phone. It should load fast, show your real menu and let a returning customer reorder in a few taps. If it is slower than the app, no reward will fix that.",
      { h2: "Week 1: put your link where regulars already look" },
      {
        ol: [
          "Add your direct ordering link to your Google listing and social bios.",
          "Print a small card or sticker with a QR code and drop one in every delivery and takeout bag.",
          "Put the same QR code on your receipts and at the register.",
          "Say it out loud: 'You can order straight from us next time.'",
        ],
      },
      { h2: "Week 2: give them a reason" },
      "A link is not a reason. Offer something that only exists on your own channel: a rewards program that only direct orders earn into, a free side on a first direct order, or early access to specials. Rewards and extras are generally safer than lower menu prices, because some marketplace agreements restrict price differences between channels. For example, DoorDash's US Marketplace terms say pickup prices on DoorDash cannot be higher than your in-store or other-platform pickup prices. Read your own signed agreement, or ask your account rep, before you advertise a lower price on your own channel.",
      { h2: "Week 3: ask, in person and by text" },
      "Your staff already talk to regulars. Give them one sentence to say and a card to hand over. If a customer has agreed to receive texts from you, a short message with your ordering link works well; only message people who have opted in.",
      { h2: "Week 4: measure and adjust" },
      {
        ul: [
          "Direct orders as a share of all online orders, tracked monthly.",
          "Repeat direct customers: how many ordered direct more than once.",
          "Which bag card or QR placement gets scanned most.",
        ],
      },
      "Reports commonly describe early movement within a month or two and a meaningful shift over several months of steady effort. Treat that as a rough guide, not a promise.",
      { h2: "Do the math on one regular" },
      "A customer who orders $40 twice a month through an app that takes 25% costs you about $20 a month in commission. The same orders direct cost a fraction of that. Run your own numbers in our savings calculator.",
    ],
  },
  {
    category: "Comparisons",
    title: "How much do delivery apps really cost a restaurant?",
    excerpt:
      "Published commission ranges, a worked example, and the costs that are easy to forget, including ours.",
    href: "/resources/what-delivery-apps-cost-restaurants",
    metaTitle: "How Much Do Delivery Apps Cost Restaurants?",
    metaDescription: "What delivery apps really cost a restaurant, with published commission rates, a worked example and the fees people forget. See the math.",
    date: "2026-12-06",
    readTime: "6 min read",
    body: [
      "By Prerana Shah, Co-founder of N4Cluster. Last updated: December 6, 2026.",
      "\"I'm building N4Cluster so restaurants can take orders directly from their regulars, without paying a commission on every sale.\"",
      "Delivery apps charge restaurants a commission of roughly 15% to 30% of each order on their main delivery plans, with a lower rate for pickup. The exact figure depends on the app, the plan you choose and the market. Grubhub publishes a lower marketing commission, but delivery is a separate fee.",
      { h2: "Published commission rates" },
      {
        table: {
          caption:
            "As published on each company's own US restaurant pricing page, checked December 6, 2026. Rates vary by plan and market and change over time. Sources are linked at the bottom of this article.",
          head: ["Platform", "Delivery plans", "Pickup"],
          rows: [
            ["DoorDash", "Basic 15%, Plus 25%, Premier 30%", "6% on every plan"],
            ["Uber Eats", "Lite 20% (from 15% in select cities), Plus 25%, Premium 30%", "7% with validated in-store pricing, 10% without"],
            ["Grubhub", "Marketing commission: Basic 5%, Plus 15%, All-access 20%. Delivery is a separate fee not stated as a percentage on the page.", "Not stated on the pages we read"],
          ],
        },
      },
      { h2: "What the percentage actually takes: a worked example" },
      "This is an illustration, not a forecast. Take a $40 order and 400 orders a month, so $16,000 in sales.",
      {
        table: {
          head: ["Commission", "Per $40 order", "Per 400 orders"],
          rows: [
            ["15%", "$6.00", "$2,400"],
            ["25%", "$10.00", "$4,000"],
            ["30%", "$12.00", "$4,800"],
          ],
        },
      },
      { h2: "Costs that are not in the headline rate" },
      "The commission is not the whole bill. Grubhub's published rate is a marketing commission with a separate delivery fee, so its total is higher than the headline number. DoorDash's pricing page says there is no payment processing fee on the commission, while its own direct-ordering tool says standard processing fees apply. Check the full fee schedule for your market before you compare totals.",
      { h2: "Direct ordering has costs too" },
      "Fair comparisons show both sides. With N4Cluster, the restaurant pays $99 a month plus $0.50 per order, with no commission. The diner pays a $0.99 fee. Card processing is a separate cost and its rate varies, so check it before you sign with anyone. For reference, Uber Eats quotes 2.5% plus $0.29 per order for processing on its own Webshop product. At 400 orders a month the platform fee is $99 plus $200, or $299.",
      { h2: "When the apps are still worth it" },
      "Apps are good at finding new customers. In our view they are worth keeping for discovery, while your regulars order direct.",
      { h2: "Work out your own number" },
      "Your average order and monthly volume change the answer. Use the savings calculator on this site with your own figures.",
      { h2: "Sources" },
      "Rates and fees were read from each company's own pages on December 6, 2026. None of the pages shows a last-updated date, and rates vary by plan and market, so confirm on the source before you decide.",
      {
        sources: [
          { label: "DoorDash: restaurant pricing", href: "https://merchants.doordash.com/en-us/pricing" },
          { label: "DoorDash: Online Ordering", href: "https://merchants.doordash.com/en-us/products/online-ordering" },
          { label: "Uber Eats: restaurant pricing, including Webshop", href: "https://merchants.ubereats.com/us/en/pricing/" },
          { label: "Grubhub: Marketplace", href: "https://get.grubhub.com/products/marketplace/" },
          { label: "Grubhub: pricing and fees", href: "https://get.grubhub.com/grubhub-pricing-and-fees/" },
          { label: "N4Cluster pricing", href: "/pricing" },
        ],
      },
    ],
  },
  {
    category: "Playbooks",
    title: "How to take online orders without paying commission",
    excerpt:
      "The main ways a restaurant can take orders online without giving up a percentage of every sale, and what each really costs.",
    href: "/resources/take-online-orders-without-commission",
    metaTitle: "Take Online Orders Without Paying Commission",
    metaDescription: "The main ways to take online orders without paying commission, what each really costs and how to choose. Compare your options here.",
    date: "2026-12-06",
    readTime: "5 min read",
    body: [
      "By Prerana Shah, Co-founder of N4Cluster. Last updated: December 6, 2026.",
      "\"I'm building N4Cluster so restaurants can take orders directly from their regulars, without paying a commission on every sale.\"",
      "You can take online orders without paying a commission. The question is what you pay instead, in money, setup time and attention. These are the main routes.",
      { h2: "Your options" },
      {
        table: {
          head: ["Option", "How you pay", "Good for", "Watch out for"],
          rows: [
            ["Your own ordering site on a flat-fee platform", "Flat monthly fee, often plus a small per-order fee", "Restaurants with regulars who want their own brand", "Per-order fees and card processing still apply"],
            ["Online ordering built into your POS", "Usually a subscription tied to the POS", "Restaurants already committed to one POS", "Tied to that vendor; compare total cost"],
            ["Phone and walk-in orders", "Staff time", "Very small or low-volume spots", "Does not scale; no order history"],
            ["A marketplace's own direct tool", "Varies; check the terms", "Testing the idea cheaply", "Read what happens to the customer data"],
          ],
        },
      },
      { h2: "What to compare" },
      {
        ul: [
          "Total monthly cost at your real order volume, including per-order and processing fees.",
          "Who owns the customer data, and whether you can export it.",
          "How fast a customer can reorder.",
          "Contract length and cancellation terms.",
        ],
      },
      { h2: "Where N4Cluster fits" },
      "N4Cluster is one option: your own ordering site, rewards and delivery coordination for $99 a month plus $0.50 per order, no commission, with a 30-day trial. See the pricing page for everything that is and is not included.",
    ],
  },
  {
    category: "Comparisons",
    title: "DoorDash alternatives for independent restaurants",
    excerpt:
      "What DoorDash, Uber Eats and Grubhub publish for restaurant fees today, what their direct-ordering tools cost, and the other ways to take orders.",
    href: "/resources/doordash-alternatives-for-independent-restaurants",
    metaTitle: "DoorDash Alternatives for Local Restaurants",
    metaDescription: "What DoorDash, Uber Eats and Grubhub publish for restaurant fees, what their direct tools cost, and other ways to take orders. Compare.",
    date: "2026-12-06",
    readTime: "7 min read",
    body: [
      "By Prerana Shah, Co-founder of N4Cluster. Last updated: December 6, 2026.",
      "\"I'm building N4Cluster so restaurants can take orders directly from their regulars, without paying a commission on every sale.\"",
      "Most independent restaurants do not need to replace DoorDash. They need a way to keep the customers who already know them. That is the real question behind 'DoorDash alternatives': what else can you set up so a regular does not pay a marketplace fee on every order? This guide lays out what the big three publish, what their own direct-ordering tools cost, and the other routes.",
      "Disclosure: N4Cluster is one of the options below. We list our own fees next to everyone else's.",
      { h2: "What the three big marketplaces publish" },
      "Rates below are the ones each company shows on its own US restaurant pricing page, checked on December 6, 2026. They vary by plan and market, and the companies change them, so confirm on the source before you decide.",
      {
        table: {
          caption: "Delivery marketplace fees as published, checked December 6, 2026. Sources are linked at the bottom of this article.",
          head: ["Marketplace", "Delivery plans", "Pickup"],
          rows: [
            ["DoorDash", "Basic 15%, Plus 25%, Premier 30%", "6% on every plan"],
            ["Uber Eats", "Lite 20% (from 15% in select cities), Plus 25%, Premium 30%. Self-delivery 15%.", "7% with validated in-store pricing, 10% without"],
            ["Grubhub", "Marketing commission: Basic 5%, Plus 15%, All-access 20%. Delivery is a separate fee that the page does not state as a percentage.", "Not stated on the pages we read"],
          ],
        },
      },
      "Two cautions. First, Grubhub's rate is a marketing commission, so it is not directly comparable to the DoorDash and Uber Eats delivery rates; its own page also gives a different 'as low as' figure in its introduction, so ask Grubhub for your actual total. Second, DoorDash and Uber Eats both advertise a short 0% introductory period on some plans (7 or 30 days on DoorDash, 30 days on Uber Eats Plus and Premium), after which the stated rates apply.",
      { h2: "The marketplaces' own direct-ordering tools" },
      "All three also sell a way to take orders on your own site. These are real options, and worth pricing out.",
      {
        table: {
          caption: "Direct ordering from the marketplaces, as published December 6, 2026.",
          head: ["Product", "What the page says", "Not stated on the page"],
          rows: [
            ["Online Ordering by DoorDash", "\"0% commission on direct orders.\" Standard payment processing fees apply.", "The processing rate"],
            ["Uber Eats Webshop", "A commission-free online ordering site you control. 2.5% order processing fee plus $0.29 per order.", "Monthly fees, if any"],
            ["Grubhub Direct", "A commission-free branded online ordering website.", "Fee terms, which we could not find on the pages we read"],
          ],
        },
      },
      "Questions worth asking any of them: who owns the customer list, can you export it, and what happens to your site if you leave the marketplace?",
      { h2: "Other ways to take orders without a marketplace cut" },
      {
        table: {
          head: ["Option", "How you pay", "Good for", "Watch out for"],
          rows: [
            ["N4Cluster", "$99 a month plus $0.50 per order. No commission. The diner pays a $0.99 fee. 30-day trial. Card processing is separate.", "Restaurants with regulars who want their own branded site, rewards and coordinated delivery", "We are newer and in a pilot stage, so ask for references"],
            ["Ordering built into your POS", "Usually a subscription tied to the POS", "Restaurants already committed to one POS", "Tied to that vendor; compare the total cost"],
            ["Phone and walk-in", "Staff time", "Very low volume", "No order history; does not scale"],
          ],
        },
      },
      { h2: "How to choose" },
      {
        ul: [
          "Add up the real monthly cost at your own volume: platform fee, per-order fee and card processing.",
          "Find out who owns the customer data and whether you can take it with you.",
          "Check contract length and how to cancel.",
          "Test the customer's side on your phone: speed and how fast a regular can reorder.",
        ],
      },
      { h2: "Our view" },
      "This is opinion, not fact: marketplaces are good at finding new customers, and most restaurants are better off keeping them for that while moving regulars to an ordering site they own. If you want a plan for that, read how to move your regulars from delivery apps to direct orders, and use the savings calculator with your own numbers.",
      { h2: "Sources" },
      "Read from each company's own pages on December 6, 2026. None of the pages shows a last-updated date.",
      {
        sources: [
          { label: "DoorDash: restaurant pricing", href: "https://merchants.doordash.com/en-us/pricing" },
          { label: "DoorDash: Online Ordering", href: "https://merchants.doordash.com/en-us/products/online-ordering" },
          { label: "Uber Eats: restaurant pricing, including Webshop", href: "https://merchants.ubereats.com/us/en/pricing/" },
          { label: "Grubhub: Marketplace", href: "https://get.grubhub.com/products/marketplace/" },
          { label: "Grubhub: pricing and fees", href: "https://get.grubhub.com/grubhub-pricing-and-fees/" },
          { label: "N4Cluster pricing", href: "/pricing" },
        ],
      },
    ],
  },
  {
    category: "Insights",
    title: "Flat fee vs commission vs per-order pricing, explained",
    excerpt:
      "Three ways online ordering software charges you, how each behaves as you grow, and the questions to ask before you sign.",
    href: "/resources/flat-fee-vs-commission-pricing",
    metaTitle: "Flat Fee vs Commission Pricing, Explained",
    metaDescription: "Flat fee, commission or per-order pricing? See how each model scales with your sales, with a worked example and questions to ask first.",
    date: "2026-12-06",
    readTime: "5 min read",
    body: [
      "By Prerana Shah, Co-founder of N4Cluster. Last updated: December 6, 2026.",
      "\"I'm building N4Cluster so restaurants can take orders directly from their regulars, without paying a commission on every sale.\"",
      "Online ordering is priced in three basic ways. They behave very differently as your sales grow, so it is worth knowing which one you are signing up for.",
      { h2: "The three models" },
      {
        table: {
          head: ["Model", "What you pay", "As sales grow", "Best when"],
          rows: [
            ["Commission", "A percentage of every order", "Cost rises with every sale", "You want customer discovery and cannot find it elsewhere"],
            ["Flat monthly fee", "A fixed amount", "Cost stays the same", "You have steady volume and regulars"],
            ["Per-order fee", "A small fixed amount per order", "Cost rises slowly, in dollars not percent", "You want costs to track activity without taking a cut"],
          ],
        },
      },
      { h2: "How they compare at the same volume" },
      "Take 400 orders a month at $40, or $16,000. A 25% commission is $4,000. A flat-plus-per-order model such as $99 a month plus $0.50 per order is $299. The gap widens as you grow, because the percentage scales with sales and the fixed fee does not. This is an illustration; add card processing and any other fees to both sides for a real comparison.",
      { h2: "Questions to ask before you sign" },
      {
        ul: [
          "What is the total monthly cost at my real volume, with every fee included?",
          "Who owns the customer data, and can I take it with me?",
          "What are the contract length and cancellation terms?",
          "What changes if my volume doubles?",
        ],
      },
      "Our own pricing is $99 a month plus $0.50 per order with no commission, a $0.99 diner fee, and a 30-day trial. Details are on the pricing page.",
    ],
  },
];

export const resourceCategories = ["All", "Insights", "Playbooks", "Comparisons", "Case Studies", "Announcements"];
