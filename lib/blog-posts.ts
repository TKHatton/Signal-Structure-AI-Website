// An optional picture inside a section, shown after that many paragraphs.
export interface BlogImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  afterParagraph: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  pillar: string;
  description: string;
  readTime: string;
  content: string[];
  sections: { heading: string; paragraphs: string[]; image?: BlogImage }[];
  cta: { text: string; href: string; buttonLabel: string };
  schema: object;
}

export const blogPosts: BlogPost[] = [
  {
    "slug": "what-changed-in-ai-search-in-2026",
    "title": "What Changed in AI Search in 2026? Simplified",
    "date": "2027-01-04",
    "author": "Lenise Kenney",
    "pillar": "Signal & Static",
    "description": "What changed in AI search in 2026 and the one change a business owner can use: free reports that show where AI answers use your website, plus why one tool's change shouldn't rewrite your plan.",
    "readTime": "4 min read",
    "content": [
      "When 2026 began, Google could tell you how often your website showed up in its search results. It had no separate report for how often your pages showed up in its AI answers. That report reached some websites in June, and by August 31 Google had opened it to all of them.",
      "It arrived in a crowded year. ChatGPT started testing ads in the United States in February. In May, Google said more than a billion people a month were using AI Mode, the version of Google Search that answers you in a conversation.",
      "Business owners had no say in either of those. The report is the change you can put to work, because it shows which of your pages Google's AI answers are already using."
    ],
    "sections": [
      {
        "heading": "The signal: open the reports that show where AI uses your website",
        "paragraphs": [
          "A power bill gives you one number for the whole house. You can see that you used more in July, but you can't tell whether it was the air conditioner or the old freezer in the garage. Google's new report is a meter on one room. It pulls AI Overviews and AI Mode out on their own and shows how often links to your site appeared there, and on which pages.",
          "You'll find it in Google Search Console, a free service for anyone who can show they own their website. Look for the Generative AI report under Performance. If it isn't there, Google says your site may not have appeared in enough AI answers yet, and that tells you something too.",
          "The report only covers Google Search, so ChatGPT isn't in it. Microsoft opened its own version in February inside Bing Webmaster Tools. That one covers Copilot and Bing's AI summaries, and it includes a sample of the phrases the AI was looking up when it used your page."
        ],
        "image": {
          "src": "/blog/what-changed-in-ai-search-in-2026/meter-on-one-room.png",
          "alt": "Under the title One number for the house. Now a meter on one room., two cards side by side. The left card, Before, shows one total: all of Google Search, 1,200 times shown. The right card, glowing green, Now, shows the AI answers on their own: 140 times shown, with the top page listed as Our Services. A note at the bottom reads: Example numbers, not an actual website.",
          "width": 1600,
          "height": 900,
          "afterParagraph": 1
        }
      },
      {
        "heading": "The static: rebuilding your plan every time one AI tool changes",
        "paragraphs": [
          "If you heard last year that posting on Reddit was the way into ChatGPT, August was a hard month for that advice. Promptwatch, a company that tracks AI answers, found that Reddit made up about 3.8% of the sources ChatGPT cited through early August. A week later it averaged 0.5%. Promptwatch called the size of the drop provisional and said it couldn't rule out a problem in its own data, but its November report still had Reddit under 1%.",
          "Anyone who spent the summer posting there did the work they were told to do, and then the tool changed.",
          "A website that says plainly what you do is useful to ChatGPT, Google and Copilot all at once. So is a Business Profile with the right hours. When one tool changes how it picks sources, that work still counts with the others."
        ]
      },
      {
        "heading": "What this looks like",
        "paragraphs": [
          "Last March, I asked the AI tools about Signal & Structure AI, and none of them knew the business existed. By April my website said clearly what I do, and the AI tools were still getting it wrong. ChatGPT once described a drug discovery company.",
          "Then I searched for my own site on Bing and found none of my pages there, so any AI tool that looked in Bing came back with nothing and filled in the blanks. I submitted the site to Bing that month and set up a Yelp listing too.",
          "By September, all five AI tools I checked could tell you what Signal & Structure AI does when you asked for it by name, and none of them made anything up. Reading my own website one more time would never have shown me what was missing. I had to look at what the search engines could see."
        ]
      },
      {
        "heading": "Try this week",
        "paragraphs": [
          "1. Sign in to Google Search Console and open the Generative AI report under Performance. If your website isn't set up there yet, adding it is your whole task this week. Google says data starts to show up in a few days.",
          "2. Write down two things: how many times your site appeared, and which page appeared most.",
          "3. Put a reminder on your calendar for Monday, February 1, to write down the same two things again.",
          "I can't tell you what AI search will do in 2027. I'd still rather start the year with a number than a guess. Next week is what to do when AI gets your business wrong.",
          "Signal & Static. One signal to add, one static to remove, every week."
        ]
      }
    ],
    "cta": {
      "text": "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      "href": "/signal-score-report",
      "buttonLabel": "Get Your Signal Score"
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": "https://signalstructure.ai/blog/what-changed-in-ai-search-in-2026#article",
      "headline": "What Changed in AI Search in 2026? Simplified",
      "description": "What changed in AI search in 2026 and the one change a business owner can use: free reports that show where AI answers use your website, plus why one tool's change shouldn't rewrite your plan.",
      "datePublished": "2027-01-04",
      "dateModified": "2027-01-04",
      "author": {
        "@id": "https://signalstructure.ai/about#lenise-kenney"
      },
      "publisher": {
        "@id": "https://signalstructure.ai/#organization"
      },
      "isPartOf": {
        "@id": "https://signalstructure.ai/blog/#blog"
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://signalstructure.ai/blog/what-changed-in-ai-search-in-2026"
      },
      "keywords": [
        "what changed in AI search in 2026",
        "Google Search Console",
        "AI Overviews",
        "AI Mode",
        "Bing Webmaster Tools",
        "AI visibility",
        "Signal & Static"
      ],
      "articleSection": "Signal & Static",
      "wordCount": 801,
      "inLanguage": "en-US"
    }
  },
  {
    slug: "how-do-you-update-what-ai-knows-about-your-business",
    title: "How Do You Update What AI Knows About Your Business? Simplified",
    date: '2026-12-28',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "A new-year check-up for what AI knows about your business: why your Google Business Profile comes first, why changing a page's date without changing the page backfires, and a ten-minute check of your own.",
    readTime: '4 min read',
    content: [
      "Juniper Row Bakery in Burlington stopped making wedding cakes in March so the owner could have her Saturdays back. In May she raised her bread prices. Juniper Row is made up for this issue, but its website is a familiar one: the wedding cake order page is still up, the price list is from last year, and the hours still say open Saturdays.",
      "In December, a couple asks ChatGPT for a wedding cake baker near Burlington. Juniper Row can come up in that answer, because the page that says it makes wedding cakes is still there to find. An AI tool describes a business from what it can read, and nothing on Juniper Row's site says what changed in March.",
      "A year is long enough for any business to drift away from its own pages. A new-year check-up is one sitting where you make the facts AI reads match the business you run now.",
    ],
    sections: [
      {
        heading: "The signal: update the facts that changed this year, starting with your Google Business Profile",
        paragraphs: [
          "Every August, schools send home the same form asking whether your phone number, address or emergency contact has changed. Nobody minds filling it out, and without it the office would still be calling a number from three years ago.",
          "Your Business Profile is that form, and AI tools read it. Google's guide for site owners says Business Profiles \"can help your products and services to be visible in both AI responses and other Google Search results.\" When BrightLocal, a company that makes local marketing tools, looked at the sources AI tools used to answer local questions, Google Business Profiles came up more than any other single website.",
          "Start with the parts that change: hours, services and prices. Google has a services editor for this, and it reviews your changes before they go live, so make them this week instead of the night before you need them.",
          "Then do the same on your website. Google's guide puts it plainly: \"Check your pages for factual errors, and update them when information changes.\"",
        ],
        image: {
          src: '/blog/how-do-you-update-what-ai-knows-about-your-business/bakery-changed-v2.png',
          alt: "Under the title The bakery changed. The website didn't., two cards side by side. The left card, What changed this year, lists: stopped wedding cakes in March, raised bread prices in May, closed on Saturdays. The right card, glowing green, What AI can still find, lists: the wedding cake order page, last year's price list, and hours that say open Saturdays. A note at the bottom reads: Juniper Row Bakery is a made-up example.",
          width: 1600,
          height: 900,
          afterParagraph: 4,
        },
      },
      {
        heading: "The static: changing the date without changing the page",
        paragraphs: [
          "AI tools lean toward pages that were updated recently. Seer Interactive, a marketing research firm, looked at thousands of pages that ChatGPT, Gemini and Perplexity pointed to in their answers this year, and nearly three out of four had been updated within the past year.",
          "Once you know that, the shortcut is tempting. You open an old page, change \"Updated 2024\" to \"Updated 2026,\" and save.",
          "Google put that move on its own list of warning signs. Its guide to helpful content asks site owners, \"Are you changing the date of pages to make them seem fresh when the content has not substantially changed?\" A new date on last year's price list is still last year's price list, and now it looks current.",
          "Change the date when you change something a customer would want to know.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "In November, I moved my next book's launch from December 13 to March 8. I made that call so the book gets a proper launch, with time to advertise and line up press before launch day.",
          "The December date was already in the bio at the bottom of this newsletter and in posts I'd written ahead of time. Changing the date was one decision. Getting it right meant going back to every place I'd already written the old one.",
          "A business has more of those places than a book does: the Business Profile, the website, and the directory listings you set up years ago and haven't opened since.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Open your Google Business Profile and read your hours, services and prices the way a new customer would. Fix anything that changed this year.",
          "2. Open the page on your website that lists what you offer. Make the same fixes, and change the page's date only if you changed something on it.",
          "3. Write down what you changed and when. Next December's check-up starts from that list.",
          "You changed a lot this year. It's worth ten minutes to make sure the places that describe you changed with it. Next week is what changed in AI search in 2026.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/how-do-you-update-what-ai-knows-about-your-business#article",
      headline: "How Do You Update What AI Knows About Your Business? Simplified",
      description: "A new-year check-up for what AI knows about your business: why your Google Business Profile comes first, why changing a page's date without changing the page backfires, and a ten-minute check of your own.",
      datePublished: '2026-12-28',
      dateModified: '2026-12-28',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/how-do-you-update-what-ai-knows-about-your-business",
      },
      keywords: ['update what AI knows about your business', 'Google Business Profile', 'content freshness', 'page dates', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 680,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "how-do-you-get-ai-to-mention-your-business",
    title: "How Do You Get AI to Mention Your Business? Simplified",
    date: '2026-12-21',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI tools often use or link a business's work without saying its name. What the research says gets your name into the answer, why the llms.txt file won't do it, and a ten-minute check of your own.",
    readTime: '4 min read',
    content: [
      "Earlier this month I was planning a new reference page for my site, the kind of page AI tools read closely because it answers a lot of questions in one place. Halfway through the plan, I stopped on one question: if ChatGPT reads every line and repeats it, will anyone hear my name?",
      "In a study Semrush published in June, the researcher Kevin Indig tracked 3,981 times a website showed up as a source in AI answers. In 62% of them, the AI linked the site in its sources and never said the business's name in the answer. ChatGPT had the widest gap. It linked a source in 87% of its appearances and named the brand in about 21%.",
      "So AI can use your work in three ways. It can use it quietly, it can link to it in the small print, or it can say your name in the sentence the customer reads. Only that last one sends someone looking for you.",
    ],
    sections: [
      {
        heading: "The signal: get your name said on other people's websites",
        paragraphs: [
          "When a friend asks you for a good mechanic, you don't send them to the shop whose sign you drove past once. You send them to the one three different people have mentioned to you. AI tools seem to lean the same way. Ahrefs studied 75,000 brands and found that how often other websites mentioned a brand by name tracked its AI visibility far more closely than backlinks did. Mentions in YouTube videos tracked closest of all.",
          "That study shows a pattern, not proof of cause, and it left out very small sites. Other research points the same direction. A University of Toronto team found in 2025 that AI search leans heavily on what others say about a business over what the business says about itself.",
          "For a local business, those other websites can be modest. Your chamber of commerce member page counts, and so does a supplier's list of shops that carry their product, a story in the local paper or the page for an event you sponsored. Each one is a place where someone other than you writes your name next to what you do.",
        ],
        image: {
          src: '/blog/how-do-you-get-ai-to-mention-your-business/used-linked-named.png',
          alt: "Three ways AI can use your work. Card 1, Used: your facts end up in the answer, but your name and link don't, so no one hears of you. Card 2, Linked: your page sits in the sources, in the small print under the answer, so a few may click. Card 3, glowing, Named: your business name is in the sentence the customer reads, so they look for you.",
          width: 1600,
          height: 900,
          afterParagraph: 1,
        },
      },
      {
        heading: "The static: waiting on a file to get you credit",
        paragraphs: [
          "Every few months a new file or snippet of code gets passed around as the way to make AI notice you. The popular one right now is llms.txt, a text file that lists your pages for AI tools. Ahrefs checked 137,000 sites in June, and of the sites that had one, 97% never got a single request for it.",
          "Google's guide for site owners says you don't need to create \"new machine readable files, AI text files, markup, or Markdown to appear in Google Search.\" Keep anything you already have. It just won't bring your name back on its own.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "Medium is one of the biggest publishing sites on the internet. In that same Semrush study, AI tools used Medium as a source 16 times and never once said its name.",
          "Size didn't protect it. The articles were useful enough to quote, so the AI quoted them, and the people reading those answers never learned where the words came from. The brands that got named more often were the ones people already knew, and being known starts off your own site.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Ask ChatGPT, Gemini or Perplexity a question your website answers well, worded the way a customer would ask it.",
          "2. Open the sources and write down what happened: your name in the answer, your link in the sources, both, or neither.",
          "3. If you got a link with no name, or nothing, write down one place outside your site that could mention you by name.",
          "A link in the small print is a start. I'd rather your name be in the sentence your customer reads. Next week is your new-year AI check-up.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/how-do-you-get-ai-to-mention-your-business#article",
      headline: "How Do You Get AI to Mention Your Business? Simplified",
      description: "AI tools often use or link a business's work without saying its name. What the research says gets your name into the answer, why the llms.txt file won't do it, and a ten-minute check of your own.",
      datePublished: '2026-12-21',
      dateModified: '2026-12-21',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/how-do-you-get-ai-to-mention-your-business",
      },
      keywords: ['get AI to mention your business', 'AI citations', 'brand mentions', 'llms.txt', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 637,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "do-your-reviews-say-what-you-did",
    title: "Do Your Reviews Say What You Did? Simplified",
    date: '2026-12-14',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI review summaries are built from the words customers write. Why reviews that name the job help AI describe your business, how Google's own task question and your service list help, why scripting reviews backfires, and a ten-minute check of your own.",
    readTime: '4 min read',
    content: [
      "In November, Google brought Ask Maps to more than 200 countries and territories. You type a question into Google Maps in plain words, and Maps answers from information on more than 300 million places, including reviews from over 500 million contributors.",
      "Google's documentation for its AI review summaries is even more direct. It says they're \"based solely on user reviews.\"",
      "So your reviews are part of how AI describes you. A review that says \"Great service\" tells an AI tool that someone was happy. A review that says \"They fixed our leaking water heater the same afternoon\" tells it what you do and how fast you do it. The more of your reviews say what you did, the more an AI tool has to say about you.",
    ],
    sections: [
      {
        heading: "The signal: make it easy for customers to name the job",
        paragraphs: [
          "When a hiring manager calls a reference, the useful question isn't \"Was she good?\" It's \"What did she do for you?\" The answer to the second one is the part that gets someone hired.",
          "Google asks a version of that question for you. For service businesses, Google says customers \"may be asked to identify what tasks your business performed,\" and that information \"will be used in the review.\" If a job you do isn't offered as a choice, you can add it to the service list on your Business Profile.",
          "Timing helps too. Ask on the day you finish, while the work is fresh in everyone's mind. Google suggests putting your review link on receipts and in thank-you emails, so the ask arrives with the job.",
          "Take Sassafras Hill Grooming in Sanford, a business made up for this issue. It has two five-star reviews. One says \"Great place. Highly recommend.\" The other says \"They worked the mats out of our doodle's coat without shaving him, and had him ready in two hours.\" Both customers were happy, and only the second one tells an AI tool what Sassafras Hill is good at.",
          "A useful review doesn't have to be long. In BrightLocal's 2026 survey of US consumers, \"long and detailed\" came last among the things people look for in a review. A handful of words about the job does more than a paragraph about how lovely everyone was.",
        ],
        image: {
          src: '/blog/do-your-reviews-say-what-you-did/same-stars-two-reviews.png',
          alt: "Same stars, two reviews. Two five-star review cards. Left: Great place. Highly recommend. Right, glowing: They worked the mats out of our doodle's coat without shaving him, and had him ready in two hours. Sassafras Hill Grooming is a made-up example.",
          width: 1600,
          height: 900,
          afterParagraph: 4,
        },
      },
      {
        heading: "The static: writing the review for them",
        paragraphs: [
          "It's tempting to hand customers a script: mention our name, the town, the service. Google's review rules say businesses shouldn't \"request that specific content be included\" when they ask. The same rules ban offering a discount or anything else in exchange, and asking only the customers you know are happy.",
          "A script also shows. Ten reviews that all say \"best roofer in Apex\" read like one very enthusiastic person with ten accounts.",
          "Ask plainly, ask everyone, and let each customer tell it their own way. The details they remember are usually the ones the next customer cares about.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "When I send someone a free Signal Score, a review is never part of the deal. If I ask for one, I ask later, on its own.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Open your Google Business Profile and check your service list. Add any job you do that's missing.",
          "2. Read your last ten reviews and count how many name a job, a problem or a result. That's your starting point.",
          "3. Write a plain ask you can send the day you finish a job: a thank-you and your Google review link, with nothing about what to write. Send it to your last two customers.",
          "Your customers already know what you did for them. Most of them only need to be asked. Next week is about getting AI to name you and credit your work.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
        image: {
          src: '/blog/do-your-reviews-say-what-you-did/the-job-list.png',
          alt: "A customer review card asking What tasks did they do? with water heater repair checked. Notes beside it: Google asks this sometimes, on reviews for service businesses. If a job is missing, add it to your service list.",
          width: 1600,
          height: 900,
          afterParagraph: 1,
        },
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/do-your-reviews-say-what-you-did#article",
      headline: "Do Your Reviews Say What You Did? Simplified",
      description: "AI review summaries are built from the words customers write. Why reviews that name the job help AI describe your business, how Google's own task question and your service list help, why scripting reviews backfires, and a ten-minute check of your own.",
      datePublished: '2026-12-14',
      dateModified: '2026-12-14',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/do-your-reviews-say-what-you-did",
      },
      keywords: ['Google reviews', 'AI review summaries', 'how to get better reviews', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 606,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "does-your-business-name-match-everywhere",
    title: "Does Your Business Name Match Everywhere? Simplified",
    date: '2026-12-07',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI tools connect everything they find about your business by its name. Why one version of your name, used word for word everywhere, helps them recognize you, why extra words in your Google name backfire, and a quick check for your own listings.",
    readTime: '4 min read',
    content: [
      "Google keeps a list of business names it won't accept on a Business Profile. \"TD Bank, America's Most Convenient Bank\" is on it. So is \"Midas Auto Service Experts.\" The bank and the auto shop are fine. The extra words are the problem.",
      "Google's rule is that your name should match the one on your storefront, your website and your stationery, the one your customers know. That rule is about one listing. It also explains how AI tools work out who you are.",
      "When a customer asks an AI tool about your business, the tool pulls from your website, your Google listing, your LinkedIn, your Facebook page and directories you may have forgotten. If your name looks the same in all of those places, they read as one business. If it shows up four different ways, the tool has to guess whether that's one business or four.",
    ],
    sections: [
      {
        heading: "The signal: pick one version of your business name and use it everywhere, word for word",
        paragraphs: [
          "Think about the contacts in your phone. Save the same person as \"Dana,\" \"Dana Smith\" and \"Dana (plumber),\" and you end up with three contacts and a text that goes to the wrong one. Most phones have a button that merges duplicates for that reason.",
          "AI tools try to do the same merging, and they need matching names to do it well. Microsoft's guidelines for Bing and Copilot say to \"use clear and consistent naming for people, organizations, products, and locations.\" They add that clear naming \"improves grounding visibility and citation accuracy,\" which means AI answers can find you and credit you correctly.",
          "Here's an example business, made up for this issue. Its sign says Juniper Lane Bakery. Its website says Juniper Lane Bakery & Cafe. Its Google listing says Juniper Lane Bakery Mebane Best Cakes. Its Facebook page says JLB Sweets. That's four names for one bakery, and only the first one is on the sign.",
          "If people also know you by a short name, you don't have to hide it. Google's guide for the code behind your website has a spot for one main name and one alternate name. Write both down once, and use the main one everywhere else.",
        ],
        image: {
          src: '/blog/does-your-business-name-match-everywhere/four-names-one-bakery.png',
          alt: "Four names, one bakery. The sign says Juniper Lane Bakery, the one customers know. The website says Juniper Lane Bakery & Cafe, the Google listing says Juniper Lane Bakery Mebane Best Cakes, and the Facebook page says JLB Sweets. Juniper Lane Bakery is a made-up example.",
          width: 1600,
          height: 900,
          afterParagraph: 3,
        },
      },
      {
        heading: "The static: dressing up your name",
        paragraphs: [
          "A city, a service or a slogan added to your name can look like free advertising. Google calls it \"unnecessary information\" and says it \"could result in the suspension of your Business Profile.\" Losing the listing is a steep price for three extra words.",
          "It also splits your name into versions. Juniper Lane Bakery Mebane Best Cakes doesn't match the sign, the website or anything a customer would type. Put the city and the cakes in your description and your first sentence, where they help, and leave the name alone.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "In October, I ran a Signal Score for a consultant whose business name was one word away from a charity in London. Four of the five AI tools I checked described the charity instead of her. She had no Google listing to anchor her name, and the closest match won.",
          "A shared name isn't something you can always fix. What you can control is giving AI one version of yours, used the same way in every place you show up, with your town and your work in the first sentence beside it.",
          "My own notes have a rule about this. My company is Signal & Structure AI, written that way every time. If the name ever changes, it changes everywhere at once, not one page at a time.",
          "That's how I keep mine straight. Here's how to check yours.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Write down the name on your sign, your business cards or your invoices. That's your name.",
          "2. Search for it, then open your website, Google Business Profile, LinkedIn, Facebook and two directories you're listed in. Write down every version you find.",
          "3. Change the ones you control to match, word for word. Move any city, service or slogan out of the name and into your description.",
          "A name is the first thing a customer types. I'd like it to lead to one business. Next week is about reviews that say what you did.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
        image: {
          src: '/blog/does-your-business-name-match-everywhere/one-name-every-place.png',
          alt: "One name, every place. A checklist with Juniper Lane Bakery written the same way on the sign and cards, website, Google Business Profile, LinkedIn, Facebook and directories. Made-up example.",
          width: 1600,
          height: 900,
          afterParagraph: 3,
        },
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/does-your-business-name-match-everywhere#article",
      headline: "Does Your Business Name Match Everywhere? Simplified",
      description: "AI tools connect everything they find about your business by its name. Why one version of your name, used word for word everywhere, helps them recognize you, why extra words in your Google name backfire, and a quick check for your own listings.",
      datePublished: '2026-12-07',
      dateModified: '2026-12-07',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/does-your-business-name-match-everywhere",
      },
      keywords: ['consistent business name', 'same business name everywhere', 'Google Business Profile name', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 685,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "what-proof-does-ai-repeat",
    title: "What Proof Does AI Repeat? Simplified",
    date: '2026-12-03',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI tools can only pass along what they find about your business. Why a claim with a name, a number and a date carries further than \"award-winning,\" why proof on other people's websites counts, and a quick test for your own pages.",
    readTime: '4 min read',
    content: [
      "\"Award-winning\" shows up on a lot of small business websites. So do \"trusted by thousands\" and \"the best in town.\" They sound like proof, but none of them says which award, which thousands or which town voted.",
      "Microsoft's guide to getting into AI search answers puts it plainly: \"Avoid vague language.\" It says words like innovative \"mean little without specifics.\"",
      "When an AI tool describes your business, it can only pass along what it finds. A claim with a name, a number and a date attached gives it something to repeat. A claim with nothing attached gives it an adjective.",
    ],
    sections: [
      {
        heading: "The signal: attach the receipt to every claim you want repeated",
        paragraphs: [
          "A receipt doesn't say \"I paid, trust me.\" It says what, how much, where and when. Anyone can check it.",
          "Your proof can work the same way. Microsoft's guide says to \"anchor claims in measurable facts.\" In practice, that means a claim answers who said so, what exactly and since when.",
          "Here's an example business, made up for this issue. Tanager Plumbing in Siler City writes \"experienced, licensed and trusted\" on its homepage. A stronger version is \"Tanager Plumbing has held a North Carolina plumbing contractor license since 2011.\" Its license number is on the page, so anyone can check it with the state board.",
          "The best receipts don't live only on your own site. In 2025, University of Toronto researchers tested which sources AI search tools cite when people ask what product or brand to choose. The tools leaned hard toward what the researchers called earned media: third-party sources, such as reviews and press, over a brand's own pages. In one test, 81.9% of the sources AI cited for car questions in the US were earned.",
          "The study covered products and brands, not local shops, and its numbers show trends, not rules. Still, proof that shows up somewhere you don't control is harder to wave away.",
        ],
        image: {
          src: '/blog/what-proof-does-ai-repeat/attach-the-receipt.png',
          alt: "Attach the receipt to the claim. On the left, a vague line: \"Experienced, licensed and trusted.\" Says who? Since when? On the right, a receipt for Tanager Plumbing in Siler City: an NC plumbing contractor license, issued by the state licensing board, since 2011, with the license number on the page. Tanager Plumbing is a made-up example.",
          width: 1600,
          height: 900,
          afterParagraph: 3,
        },
      },
      {
        heading: "The static: adjectives dressed up as proof",
        paragraphs: [
          "\"Trusted by thousands\" is a lot of people to never name one of. \"Award-winning\" with no award is a trophy case with the lights off.",
          "Microsoft calls these \"unanchored claims\" and says they leave AI \"unsure how to classify\" what you're describing.",
          "Made-up proof is worse than none. Since October 2024, the US Federal Trade Commission has banned fake reviews and testimonials, including ones written by AI. If an AI tool repeats a fake, you've spread it twice.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "This fall I ran a Signal Score for a coach. When the AI tools answered from memory, one of them invented two founders for her business. When they could search the web, all four described her correctly, and two recommended her by name. The difference was what they could find.",
          "That made me curious about my own receipts, so I searched for my name on websites I don't own.",
          "In November, I spoke at Advance HE's Artificial Intelligence Symposium. Their programme lists my name and my talk, about a training I led where one woman used what she learned to get a new job two days later.",
          "She Is AI's team page lists my title, and the 2025 Open Source Accessibility Summit in Raleigh names me as a speaker. Those are some of the places I'm found, and there are others.",
          "I didn't write any of those pages, and I can't change them. That's why they count. When someone asks an AI tool who teaches this, it isn't stuck with what I say about myself. It can find other people saying it.",
          "One of them shows how thin a receipt can be. When I spoke at that summit, I didn't have a company to list yet, so the page shows my name and nothing else. The other speakers have a title and an organization next to theirs. A name by itself is hard for a person, or an AI tool, to connect to anything.",
          "Now I know where some of my receipts live. Here's how to find yours.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Open your homepage and your About page. Highlight every word that sounds like proof but names nothing: best, trusted, award-winning, experienced, top-rated.",
          "2. For each one, write the receipt next to it: who said so, what exactly and since when. If you can't find a receipt, cut the word.",
          "3. Search your business name and look for pages you didn't write: a license lookup, a chamber directory, an event page, a local news story. Those are receipts too. If one has old or missing details, ask whoever runs it to update it.",
          "I'd rather give AI one fact it can check than ten words it has to take on faith. Next week is about using the same name everywhere.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
        image: {
          src: '/blog/what-proof-does-ai-repeat/says-who-test.png',
          alt: "The \"Says who?\" test. Six words that sound like proof but name nothing: best, trusted, top-rated, award-winning, experienced, the leading. Have a receipt? Write who said so, what and since when. Found on another site? That counts too. No receipt? Cut the word.",
          width: 1600,
          height: 900,
          afterParagraph: 3,
        },
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/what-proof-does-ai-repeat#article",
      headline: "What Proof Does AI Repeat? Simplified",
      description: "AI tools can only pass along what they find about your business. Why a claim with a name, a number and a date carries further than \"award-winning,\" why proof on other people's websites counts, and a quick test for your own pages.",
      datePublished: '2026-12-03',
      dateModified: '2026-12-03',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/what-proof-does-ai-repeat",
      },
      keywords: ['proof AI can repeat', 'how to get recommended by AI', 'vague marketing claims', 'earned media', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 776,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "how-to-write-an-answer-ai-can-quote",
    title: "How Do You Write an Answer AI Can Quote? Simplified",
    date: '2026-11-30',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI can repeat one line from your website without the rest of the page around it. How to write an answer that still makes sense by itself, why you don't have to write like a robot, and a quick test for your own website.",
    readTime: '4 min read',
    content: [
      "In September, I decided people were waiting too long for their Signal Score report. My website promised it in two business days, and I wanted to get that down to 30 minutes if I could.",
      "Then I fixed a setting on my end and placed a test order. The report showed up that same day. I'd automated it in August, but seven pages of my website still gave the old wait. Six said two business days and one said 48 hours. One line even said the report was \"done by hand.\"",
      "Those sentences were short, clear and easy to repeat. They were also wrong. If an AI tool had passed one along to a customer, it would have been quoting me correctly.",
      "AI can repeat a line from your website without the rest of the page around it. That line has to make sense by itself, and it has to be true today.",
    ],
    sections: [
      {
        heading: "The signal: write one answer that still makes sense when it's lifted off the page",
        paragraphs: [
          "Think of one text message, screenshotted from a long conversation: \"Yes, but only on Thursdays.\" You know what it means because you know the question. Nobody else does.",
          "Answers on a website can have the same problem. Microsoft says AI assistants \"don't read a page top to bottom like a person would.\" They break it into smaller pieces and build answers from those. One of Microsoft's tips is to write sentences that \"make sense even when pulled out of context.\"",
          "Here's an example business, made up for this issue. A customer asks Blue Door Piano Tuning, \"Do you work on old pianos?\" The website says, \"Yes, but we have to see it first.\" Lifted off the page, that could be about a piano, a couch or a used car.",
          "A stronger answer is \"Blue Door Piano Tuning in Asheboro tunes pianos more than 50 years old, after a 30-minute inspection.\" It names the business, the service, the place and the catch.",
          "Put your answer near the top of the page, right under the question. Growth advisor Kevin Indig studied 18,012 ChatGPT citations, and 44.2% pointed to the first 30% of the page's text. That's a pattern, and it doesn't guarantee anything. Microsoft says there's \"no secret sauce\" for getting picked, either.",
        ],
        image: {
          src: '/blog/how-to-write-an-answer-ai-can-quote/answer-lifted-off-the-page.png',
          alt: "Two answers lifted off a page. \"Yes, but we have to see it first\" could be about a piano, a couch or a used car. \"Blue Door Piano Tuning in Asheboro tunes pianos more than 50 years old, after a 30-minute inspection\" names the business, the service, the place and the catch. Blue Door Piano Tuning is a made-up example.",
          width: 1600,
          height: 900,
          afterParagraph: 4,
        },
      },
      {
        heading: "The static: \"I have to write like a robot so AI can read it\"",
        paragraphs: [
          "Google's guide to its AI search features says, \"You don't need to write in a specific way just for generative AI search.\" It also says you don't have to break your pages into tiny pieces. That guide only covers Google, but the advice is good for your human readers too.",
          "Robot writing often repeats one phrase until it stops meaning anything: \"Our Asheboro piano tuning team handles Asheboro piano tuning for all your Asheboro piano tuning needs.\" By the third Asheboro, the piano wants to move.",
          "That's keyword stuffing. I wrote about it in The New Word of Mouth as one of the ways people gamed Google's rankings. Google's spam policies still ban it.",
          "A study published in 2024 tested it on AI answers. The team included researchers from Princeton University and the Indian Institute of Technology Delhi. Keyword stuffing didn't help a page take up more of the AI's answer. On average, adding statistics or quotes from credible sources did. The main tests used an older AI model, so I trust the direction more than the exact percentages.",
        ],
        image: {
          src: '/blog/how-to-write-an-answer-ai-can-quote/asheboro-piano-wants-to-move.png',
          alt: "A made-up sentence that says Asheboro three times, with each Asheboro shown as static. Beside it, a piano on wheels rolls away. The headline says, \"By the third Asheboro, the piano wants to move.\"",
          width: 1600,
          height: 900,
          afterParagraph: 2,
        },
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "Microsoft's own example is a dishwasher. Its guide says a product page should say \"42 dB dishwasher designed for open-concept kitchens\" instead of \"quiet dishwasher.\" Every dishwasher ad says quiet. The number gives a shopper something to compare.",
          "My fix was even plainer. By the next day, I'd updated the old wait on all seven pages. One old line left behind could still be the one AI repeats.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Pick the question customers ask you most. Find your answer on your website.",
          "2. Paste only the answer into a blank note. Could a stranger tell which business it's about, what you're offering and any limits?",
          "3. Check that it's still true. Fix what's missing or old, then put the new answer near the top of the page, under the question.",
          "If you change a price, a wait time or a policy, search your website for the old one.",
          "My old answer was easy to quote. Now I check that it's true first. Next week is about proof AI can repeat.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
        image: {
          src: '/blog/how-to-write-an-answer-ai-can-quote/blank-note-test.png',
          alt: "The blank-note test. A blank note says, \"Paste only your answer here.\" Beside it are four questions to check: Which business is it? What are you offering? Are there any limits? Is it still true?",
          width: 1600,
          height: 900,
          afterParagraph: 3,
        },
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that's what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/how-to-write-an-answer-ai-can-quote#article",
      headline: "How Do You Write an Answer AI Can Quote? Simplified",
      description: "AI can repeat one line from your website without the rest of the page around it. How to write an answer that still makes sense by itself, why you don't have to write like a robot, and a quick test for your own website.",
      datePublished: '2026-11-30',
      dateModified: '2026-11-30',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/how-to-write-an-answer-ai-can-quote",
      },
      keywords: ['how to write an answer AI can quote', 'get quoted by AI', 'how to show up in ChatGPT', 'keyword stuffing', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 760,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "describe-your-business-in-one-sentence",
    title: "How Do You Describe Your Business in One Sentence? Simplified",
    date: '2026-11-23',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI tools describe your business from the words they find about you. One plain sentence, used the same way everywhere, gives them something to repeat. How to write it, where it goes first, and the slogan habit that gets in the way.",
    readTime: '4 min read',
    content: [
      "I don't ask people what they do for work anymore. Being told I was permanently disabled changed how I approach social interactions, especially meeting someone new. The question \"So, what do you do for work?\" comes up almost every time, and for a long stretch it was the one question I dreaded. Now I ask people what they do for fun. You learn more about someone that way anyway.",
      "So there's some irony in this week's lesson. The question I skip is the one your business has to answer well, because customers ask it about you all the time, and more and more, they ask AI.",
      "In person, a fuzzy answer is fine. The other person can ask a follow-up. AI can't. When a customer asks ChatGPT or Gemini about your business, the tool builds its answer out of the words it finds about you: your website, your Google listing, your LinkedIn, the directories you signed up for years ago. If every one of those says something a little different, AI has to stitch a description together from the pieces. One clear sentence, used the same way everywhere, gives it something to repeat.",
    ],
    sections: [
      {
        heading: "The signal: write one plain sentence that says who you help, what you do and where, then put it first",
        paragraphs: [
          "Here's an example business, made up for this issue. Say you run Pine Street Bookkeeping in Sanford. Your sentence could be: \"Pine Street Bookkeeping does monthly books and tax prep for small businesses in Sanford, North Carolina.\"",
          "Nothing fancy. It answers the three things a customer types into a search box: what kind of help, for whom, and near where.",
          "Then use that sentence word for word as the first line in the places AI reads most: the top of your homepage, the first line of your Google Business Profile description, and the opening of your LinkedIn and Facebook pages. Google's own guidelines say the Business Profile description should give \"useful information on services and products offered,\" and they don't allow links. Your sentence fits that exactly.",
          "Think of giving a delivery driver your address. If your order form says \"Suite 200,\" your text says \"around back\" and your sign says \"the blue building,\" the package might show up. It might also end up next door. One version of the directions, everywhere, and the driver doesn't have to guess.",
        ],
      },
      {
        heading: "The static: the clever slogan in the spot where your sentence should go",
        paragraphs: [
          "\"Where vision meets results.\" \"Your partner in possibility.\" They sound nice on a banner. Nobody has ever opened ChatGPT and typed, \"Who's the best where-vision-meets-results near me?\"",
          "When a slogan sits at the top of your homepage, it's often the first thing AI reads about you, and it tells the tool nothing it can pass along. If you love your slogan, keep it. Put it on the mugs. Just let the plain sentence go first.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "I've had to write mine more than once. This fall I rebuilt my LinkedIn profile around AEO, the service I sell, and it left out the books, the teaching and the builds. The line I kept coming back to was the plain one: I make complicated things simple. For the business, it's just as plain: Signal & Structure AI helps small businesses show up when customers ask ChatGPT, Gemini, Claude and Perplexity who to hire.",
          "Neither one would win a slogan contest. Both are easy to say back.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "1. Fill in the blanks: [Business name] helps [who] with [what] in [where]. Use the words your customers use, not the words in your industry.",
          "2. Read it out loud. If it takes a breath in the middle, cut it down.",
          "3. Paste it as the first line of your homepage and your Google Business Profile description.",
          "Then say it out loud the next time someone asks what you do. If they can say it back to you correctly, it's ready.",
          "I'd rather be easy to describe than impressive and hard to repeat. Next week is about writing the answer AI quotes, the part that comes right after your sentence.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that is what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/describe-your-business-in-one-sentence#article",
      headline: "How Do You Describe Your Business in One Sentence? Simplified",
      description: "AI tools describe your business from the words they find about you. One plain sentence, used the same way everywhere, gives them something to repeat. How to write it, where it goes first, and the slogan habit that gets in the way.",
      datePublished: '2026-11-23',
      dateModified: '2026-11-23',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/describe-your-business-in-one-sentence",
      },
      keywords: ['describe your business in one sentence', 'business description for AI', 'Google Business Profile description', 'how to show up in ChatGPT', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 650,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "how-ai-decides-who-to-recommend",
    title: "How Does AI Decide Who to Recommend? Simplified",
    date: '2026-11-16',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AI tools don't keep a ranked list of businesses. Every time a customer asks, they look things up and name the ones they feel surest about. Here's how that works, the free listing most small businesses skip, and one thing to try this week.",
    readTime: '4 min read',
    content: [
      "Last week's example, Tasha, asked ChatGPT for a bookkeeper and got three names. If she'd asked the same question again after lunch, she could easily have gotten a different three.",
      "I learned this the annoying way. In May, while I was building the Signal Score, I ran the same business through it twice and got two different scores. Nothing about the business had changed between runs. The AI part of the check just didn't answer the same way twice, and I had to rebuild that piece so one lucky or unlucky answer couldn't decide anyone's score.",
      "AI tools don't keep a ranked list of businesses somewhere, waiting to be read off. Every time a customer asks, the tool goes looking. For a question like \"Who's a good bookkeeper in Durham?\" ChatGPT, Gemini, Copilot and Perplexity can all search the web right then, read what comes back, and name the businesses they feel surest about. Ask again, and the search, the reading and the answer can all come out a little different.",
      "So nobody owns the top spot. What you can change is how often your name comes up.",
    ],
    sections: [
      {
        heading: "The signal: be listed on both search engines these tools borrow from",
        paragraphs: [
          "When an AI tool looks something up, it doesn't search the whole internet by itself. It borrows a search engine. Google's AI answers pull from Google's own search index, and Google says a complete Business Profile helps you show up in them. Microsoft's Copilot pulls from Bing. ChatGPT says it uses \"third-party search providers,\" and news reports name Bing as one of them.",
          "Picture a substitute teacher calling roll. She can only call the names on the sheet the office gave her. You can be the sharpest kid in the room, and if the office left you off that sheet, she's never calling your name.",
          "Most owners set up Google years ago and never thought about Bing. Bing Places for Business is free. If your Google Business Profile is already verified, Bing can import it, and Microsoft says a new listing usually takes 7 to 12 days to go live. That's a good reason to start this week.",
        ],
      },
      {
        heading: "The static: \"I asked ChatGPT once and came up third, so I'm number three\"",
        paragraphs: [
          "One answer is one answer. Treating it like a ranking is like weighing yourself the morning after Thanksgiving and calling that your weight for the year. The scale didn't lie to you. You just caught it on an unusual day.",
          "Be careful with anyone selling you a guaranteed spot in ChatGPT, too. When the list changes almost every time someone asks, a promised spot on it doesn't mean much.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "In January, Rand Fishkin of SparkToro published a study he ran with Patrick O'Donnell of Gumshoe, a company that tracks AI answers. They had 600 volunteers ask ChatGPT, Claude and Google's AI the same 12 questions, close to 3,000 times in all. One of the questions asked for Volvo dealers in Los Angeles.",
          "The answers almost never matched. Fishkin put the odds of ChatGPT or Google's AI giving the same list twice in 100 tries at less than 1 in 100. Getting the same list in the same order was closer to 1 in 1,000. His advice was to stop paying attention to where a brand lands on the list and to watch how often it shows up across many tries.",
          "It's the same lesson I ran into in May, and it changed how I check every business since.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "Take the customer question you used last week. Ask it in ChatGPT five times, opening a new chat each time, and make a tally mark every time your business is named.",
          "Three out of five tells you far more than \"third.\" Zero out of five tells you exactly where to start.",
          "I'd rather know my odds than hold on to a ranking that changes every time someone asks. Next week is about your one clear sentence, the line that helps AI describe you the same way every time.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that is what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/how-ai-decides-who-to-recommend#article",
      headline: "How Does AI Decide Who to Recommend? Simplified",
      description: "AI tools don't keep a ranked list of businesses. Every time a customer asks, they look things up and name the ones they feel surest about. Here's how that works, the free listing most small businesses skip, and one thing to try this week.",
      datePublished: '2026-11-16',
      dateModified: '2026-11-16',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/how-ai-decides-who-to-recommend",
      },
      keywords: ['how does AI decide who to recommend', 'how ChatGPT recommends businesses', 'why AI gives different answers', 'Bing Places for Business', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 655,
      inLanguage: 'en-US',
    },
  },
  {
    slug: "what-is-aeo",
    title: "What is AEO? Simplified",
    date: '2026-11-09',
    author: 'Lenise Kenney',
    pillar: 'Signal & Static',
    description:
      "AEO, or answer engine optimization, means making sure AI tools like ChatGPT can find your business, understand what you do, and trust it enough to say your name. Here it is in plain words, with one thing to try this week.",
    readTime: '4 min read',
    content: [
      "Here's an example, not a client. Tasha runs a gift shop in downtown Durham, and two weeks before tax season she realizes she needs a bookkeeper. She doesn't open Google. She opens ChatGPT on her laptop between customers and types, \"Who's a good bookkeeper for a small retail shop in Durham?\"",
      "It gives her three names. She calls the first one and books a meeting that afternoon.",
      "Every other bookkeeper in Durham just lost a client they'll never know existed. Nobody ranked lower or got a bad review. They weren't in the answer, and that was the whole contest.",
      "That's what AEO is about. It stands for answer engine optimization, and it means making sure AI tools like ChatGPT, Gemini, Claude and Perplexity can find your business, understand what you do, and trust what they find enough to say your name when someone asks.",
      "I think of it like a store. SEO gets your product on the shelf. AEO is the clerk, the one people turn to and ask, \"Which one would you get?\" Being on the shelf still counts, but more of your customers are skipping the aisle and going straight to the clerk.",
      "I'll admit I'm one of them. I used to Google everything. Now when I need something, I ask AI first, and I'm the person who studies how those answers get put together. If my habit changed, your customers' habits did too.",
    ],
    sections: [
      {
        heading: "The signal: check with your customer's question, not your business name",
        paragraphs: [
          "Typing \"What do you know about Smith Bookkeeping?\" tells you whether an AI tool knows you exist. It's a fine place to start, and it's where most people stop. Your customers don't ask that, though. They ask who to hire, and that's the question that decides who gets the call.",
          "So when you check, type what a new customer would type: the service, the town, maybe the situation they're in. Then read the names that come back as if you were Tasha with ten minutes before the next customer walks in.",
        ],
      },
      {
        heading: "The static: \"AEO is SEO with a new name, so my SEO person has it covered\"",
        paragraphs: [
          "Your SEO person might be great. A search engine ranks pages, and they're good at helping your pages rank. An AI tool works differently. It reads across your website, your reviews, the directories you forgot you joined, and the places people talk about local businesses, and then it decides what it believes about you. When those sources disagree, or barely mention you, it doesn't flag a problem. It just recommends someone it feels surer about.",
          "Good SEO helps here. It isn't the whole job anymore, and nobody sends you a notice when the job changed.",
        ],
      },
      {
        heading: "What this looks like",
        paragraphs: [
          "This summer I tested 52 small businesses across the Triangle, in Durham, Raleigh, Cary, Chapel Hill, Morrisville and Apex, against four AI tools. None of them reached the top visibility tier, and ten of the 52 couldn't be identified by any of the four.",
          "These were working businesses with customers and websites. AI just didn't have enough to go on.",
        ],
      },
      {
        heading: "Try this week",
        paragraphs: [
          "Pick the one question a new customer asks before hiring someone like you. Type it into two different AI tools and write down every business they name, in order.",
          "If you're on the list, notice what the AI said about you and whether you'd hire that version of yourself. If you're not, that's useful too. You found it out on a Tuesday instead of from a client who went somewhere else.",
          "I'll take a list of names on a notepad over guessing any day. Next week we'll look at how AI decides which names make that list.",
          "Signal & Static. One signal to add, one static to remove, every week.",
        ],
      },
    ],
    cta: {
      text: "If you want the full picture of what AI says about your business, that is what the Signal Score is for.",
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': "https://signalstructure.ai/blog/what-is-aeo#article",
      headline: "What is AEO? Simplified",
      description: "AEO, or answer engine optimization, means making sure AI tools like ChatGPT can find your business, understand what you do, and trust it enough to say your name. Here it is in plain words, with one thing to try this week.",
      datePublished: '2026-11-09',
      dateModified: '2026-11-09',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': "https://signalstructure.ai/blog/what-is-aeo",
      },
      keywords: ['what is AEO', 'answer engine optimization', 'AEO vs SEO', 'how to show up in ChatGPT', 'AI visibility', 'Signal & Static'],
      articleSection: 'Signal & Static',
      wordCount: 592,
      inLanguage: 'en-US',
    },
  },
  {
    slug: 'zero-to-75-signal-score',
    title: 'Our Signal Score Went From 0 to 75. Here Is What Moved It.',
    date: '2026-05-08',
    author: 'Signal & Structure AI',
    pillar: 'Company & Culture',
    description:
      'Sixty days ago our Signal Score was zero. Here is exactly what we did, what moved the number, and what is still broken even at Strong Signal.',
    readTime: '5 min read',
    content: [
      'Sixty days ago, we asked ChatGPT, Claude, Gemini, and Perplexity about our own business. None of them knew who we were. Two of them described a different company entirely.',
      'Today our Signal Score™ is 75 out of 100. Strong Signal.',
    ],
    sections: [
      {
        heading: 'Where We Started',
        paragraphs: [
          'Our first post in this series covered the zero. Every one of our six scoring categories came back at zero or near zero. The website existed. AI could not make sense of it.',
          'A few platforms went further than just missing us. They filled the gap with a guess, and the guess was an existing company called Signal AI, based in London, that has nothing to do with us. When AI cannot find accurate information, it does not stay quiet. It reaches for the closest match and presents it with full confidence.',
          'That is the part that should worry any business owner reading this. Invisible is bad. Confidently wrong is worse.',
        ],
      },
      {
        heading: 'What We Actually Did',
        paragraphs: [
          'We did not buy ads. We did not run SEO tricks. We fixed the specific gaps our own audit found, in this order.',
          'Schema markup on every page. This is the structured data that tells AI what a page is about, not just what it says. Before, AI had to guess at our business name, location, and services from plain text. After, it could read the answer directly.',
          'Claimed and built out our Google Business Profile. A blank or unclaimed profile gives AI almost nothing to work with. A complete one gives it a verified name, address, phone number, hours, and category.',
          'Fixed NAP consistency. Our business name, address, and phone number now match exactly across every platform where we appear. Before, small variations, an old suite number here, a shortened business name there, made it harder for AI to confirm we were the same business across sources.',
          'Rewrote our website content so AI could parse it cleanly. Not for humans reading it differently, but so the underlying structure separated facts like services and location from general marketing language.',
          'Submitted directly to Bing Webmaster Tools. ChatGPT’s web results lean on Bing. If Bing has not indexed you, ChatGPT has a harder time finding you no matter what else you fix.',
          'None of this is complicated. All of it took time we had to actually spend.',
        ],
      },
      {
        heading: 'What Is Still Broken',
        paragraphs: [
          'Here is the part we are not going to smooth over. Even at a 75, AI still gets things wrong about us.',
          'Across the four platforms we test, our overall hallucination rate is 77.8%. Claude describes us accurately. ChatGPT and Gemini still invent services we do not offer and point to a website that is not ours.',
          'A Strong Signal score does not mean AI has stopped guessing. It means the platforms can now find us, describe most of what we do correctly, and recommend us when asked. The remaining gap still costs us accuracy, and closing it is slower work than the first 75 points. We are not finished. We are going to keep testing and keep publishing what we find.',
        ],
      },
      {
        heading: 'What This Means for You',
        paragraphs: [
          'If your business has never been tested against AI platforms, you do not know which of these two problems you have. Maybe AI cannot find you at all. Maybe AI finds you and gets the details wrong. Either one costs you customers who never see an accurate answer about your business.',
          'The fixes that moved our score from 0 to 75 are not exotic. Schema markup, a complete Google Business Profile, consistent contact information, content AI can parse, and getting indexed where the platforms actually look. Every business can do this work. Most have not started.',
        ],
      },
    ],
    cta: {
      text: 'Run the free Signal Pulse and see where your business stands right now.',
      href: '/signal-pulse',
      buttonLabel: 'Run the Free Signal Pulse',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': 'https://signalstructure.ai/blog/zero-to-75-signal-score#article',
      headline: 'Our Signal Score Went From 0 to 75. Here Is What Moved It.',
      description: 'Sixty days ago our Signal Score was zero. Here is exactly what we did, what moved the number, and what is still broken even at Strong Signal.',
      datePublished: '2026-05-08',
      dateModified: '2026-05-08',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://signalstructure.ai/blog/zero-to-75-signal-score',
      },
      keywords: ['Signal Score', 'AI visibility', 'case study', 'hallucination rate', 'AI discoverability journey'],
      articleSection: 'Company & Culture',
      wordCount: 900,
      inLanguage: 'en-US',
    },
  },
  {
    slug: 'free-5-minute-ai-visibility-check',
    title: 'The Free 5-Minute AI Visibility Check You Can Do Right Now',
    date: '2026-04-01',
    author: 'Signal & Structure AI',
    pillar: 'How-To',
    description:
      'Want to know what AI platforms say about your business? Here is how to check in 5 minutes using our free tool.',
    readTime: '4 min read',
    content: [
      'Most business owners have no idea what AI platforms say about their business. They assume if they have a website and good reviews, AI knows who they are. That assumption is usually wrong.',
      'The fastest way to find out where you stand is to ask AI directly. We built a free tool that does exactly that.',
    ],
    sections: [
      {
        heading: 'What the Check Does',
        paragraphs: [
          'The AI Visibility Check asks the leading AI platforms about your business and shows you what each one says. You get to see the actual responses, word for word, exactly as a potential customer would see them.',
          'It tests ChatGPT, Claude, Gemini, and other major AI platforms. Each platform accesses business information differently, which is why testing multiple platforms matters. One platform might know you exist while another has never heard of you.',
          'The tool runs the check and shows you the results in plain language. No jargon. No technical explanations. Just what AI said about your business and whether it got the facts right.',
        ],
      },
      {
        heading: 'Why This Matters',
        paragraphs: [
          'When someone asks AI for a recommendation in your industry, they are not getting a list of links to click through. They are getting a direct answer with specific business names and reasons to choose one over another.',
          'If AI does not know you exist, you are not in that answer. If AI knows you exist but gets the details wrong, you are in the answer but presenting incorrect information. Both scenarios cost you referrals.',
          'The check tells you which scenario you are in. That is the starting point for everything else.',
        ],
      },
      {
        heading: 'How to Run the Check',
        paragraphs: [
          'Go to the AI Visibility Check tool. You will need a free ChatGPT account. If you do not have one, it takes about 30 seconds to create.',
          'Once you are in the tool, it will ask for your business name and location. That is all it needs. The tool handles the rest.',
          'It queries all the AI platforms checked, compares the responses to what you told it about your business, and gives you a summary of what each platform knows and what it got wrong.',
          'The whole process takes about 5 minutes. You do not need to install anything. You do not need to give us your email. You just run the check and see the results.',
        ],
      },
      {
        heading: 'What You Will Learn',
        paragraphs: [
          'The check shows you three things.',
          'First, whether AI platforms know your business exists. Some businesses get recognized on all the platforms checked. Some get recognized on one or two. Many get recognized on none.',
          'Second, how accurately AI describes your business. Does it get your services right? Your location? Your hours? Or does it list services you do not offer, locations you are not at, or details that are completely wrong?',
          'Third, which platforms are the weakest for you. If ChatGPT knows you but Claude does not, that tells you where the gap is. If all the platforms checked are missing the same piece of information, that tells you what needs to be fixed first.',
        ],
      },
      {
        heading: 'What Happens After You Run the Check',
        paragraphs: [
          'You get the results immediately. No waiting. No follow-up calls. Just a clear breakdown of what AI knows about your business right now.',
          'If the results show gaps or inaccuracies, that is normal. Most businesses have them. The check is designed to surface those issues so you know exactly what to address.',
          'If you want help fixing what the check finds, we offer a full Signal Score audit that goes deeper. But the free check is a good starting point to see whether you even have a problem.',
        ],
      },
      {
        heading: 'Why We Built This as a Free Tool',
        paragraphs: [
          'AI visibility is a new problem. Most businesses do not know it exists yet. The fastest way to show them is to let them check their own business and see the results for themselves.',
          'We could have gated this behind an email form or required a sales call. We did not. You can run the check, see the results, and decide what to do next. No pressure. No tricks.',
          'If the results show you are in good shape, great. If they show gaps, you know what you are dealing with. Either way, you have more information than you had five minutes ago.',
        ],
      },
    ],
    cta: {
      text: 'Run the free Signal Pulse and see what AI platforms say about your business.',
      href: '/signal-pulse',
      buttonLabel: 'Run the Free Signal Pulse',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': 'https://signalstructure.ai/blog/free-5-minute-ai-visibility-check#article',
      headline: 'The Free 5-Minute AI Visibility Check You Can Do Right Now',
      description: 'Want to know what AI platforms say about your business? Here is how to check in 5 minutes using our free tool.',
      datePublished: '2026-04-01',
      dateModified: '2026-04-01',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://signalstructure.ai/blog/free-5-minute-ai-visibility-check',
      },
      keywords: ['AI visibility', 'AI discoverability', 'Signal Pulse', 'free AI check', 'business visibility'],
      articleSection: 'How-To',
      wordCount: 850,
      inLanguage: 'en-US',
    },
  },
  {
    slug: 'five-things-ai-gets-wrong',
    title: '5 Things AI Gets Wrong About Your Business Right Now',
    date: '2026-03-05',
    author: 'Signal & Structure AI',
    pillar: 'Education',
    description:
      'AI platforms are making claims about your business right now. Here are the 5 most common errors we see and why most businesses have no idea.',
    readTime: '5 min read',
    content: [
      'Right now, someone is asking an AI platform about a business like yours. The answer they get might include the wrong address, outdated services, a competitor\'s phone number, or a description of something you have never offered. And you have no idea it is happening.',
      'AI platforms do not fact-check themselves. They assemble answers from whatever data they can find. When that data is incomplete, inconsistent, or missing entirely, the answers reflect it. Here are the five most common things we see when we audit businesses.',
    ],
    sections: [
      {
        heading: '1. AI Says You Offer Services You Do Not Provide',
        paragraphs: [
          'This is the most common hallucination. An AI platform looks at your industry, your location, and whatever fragments of data it can find, then fills in the gaps with assumptions.',
          'A marketing agency gets described as offering web development. A financial advisor gets listed as providing tax preparation. A restaurant gets credited with catering services they have never offered. The AI is not lying. It is guessing, and it is guessing wrong.',
          'The problem is not that AI is unreliable. The problem is that your actual services are not structured in a way AI can find. So it makes its best guess based on your industry. And best guesses lead to wrong answers.',
        ],
      },
      {
        heading: '2. AI Gets Your Location Wrong',
        paragraphs: [
          'AI platforms pull location data from multiple sources. When those sources disagree, AI either picks the wrong one or creates a hybrid that does not exist.',
          'We have seen a business in Durham, NC get listed in Durham, England. We have seen businesses that moved years ago still showing the old address. We have seen AI merge two different businesses at two different addresses into one listing.',
          'When a potential customer asks AI for a recommendation near them and your location is wrong, you are not just invisible. You are in the wrong place entirely.',
        ],
      },
      {
        heading: '3. AI Cannot Describe What Makes You Different',
        paragraphs: [
          'Ask an AI what your business does and you might get a generic answer that could apply to any competitor. There is no mention of your methodology, your niche, your approach, or what separates you from the other ten businesses in the same category.',
          'This is one of the most damaging issues because it turns every business into a commodity. If AI describes you the same way it describes your competitor, the customer has no reason to choose you. Your differentiation disappears.',
          'The reason this happens is that most businesses have not given AI anything specific to work with. Your differentiator might be obvious to you and your customers, but if it is not structured in a way AI can parse, it does not exist in AI\'s version of reality.',
        ],
      },
      {
        heading: '4. AI Attributes Your Work to Someone Else',
        paragraphs: [
          'This one is subtle and frustrating. You create a methodology, publish original thinking, or build a body of expertise. AI absorbs it into the general knowledge pool and attributes it to a larger competitor or a generic source.',
          'Your intellectual property gets flattened into "common knowledge" and the credit goes to whoever has the stronger entity signal. For smaller businesses competing against larger ones, this is a real threat. It is not enough to create great work. AI needs to know it belongs to you.',
        ],
      },
      {
        heading: '5. AI Does Not Know You Exist at All',
        paragraphs: [
          'This is the most common issue and the easiest to overlook. You assume AI knows about your business because you have a website. But having a website is not enough.',
          'If no AI platform mentions you by name when asked about your industry in your location, you are functionally invisible. Every day, potential customers are asking AI for recommendations and getting answers that do not include you. They are not choosing your competitor over you. They never knew you were an option.',
          'This is not a niche problem. In our audits, we see this with businesses of every size, in every industry. The majority score far lower than they expect. Many score zero.',
        ],
      },
      {
        heading: 'The Uncomfortable Truth',
        paragraphs: [
          'All five of these problems have something in common. They are invisible to the business owner. You cannot see what AI says about you unless you ask. Most business owners never think to ask.',
          'The other thing they have in common: every one of them is fixable. Not with ads, not with SEO tricks, not with shortcuts. But it does require understanding how AI finds, evaluates, and represents businesses. And that is a very different skill set from traditional marketing.',
          'If you do not know what AI is saying about your business, that is the first thing to find out. Everything else follows from there.',
        ],
      },
    ],
    cta: {
      text: 'Get your Signal Score and see what AI platforms are actually saying about your business.',
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': 'https://signalstructure.ai/blog/five-things-ai-gets-wrong#article',
      headline: '5 Things AI Gets Wrong About Your Business Right Now',
      description: 'AI platforms are making claims about your business right now. Here are the 5 most common errors we see and why most businesses have no idea.',
      datePublished: '2026-03-05',
      dateModified: '2026-03-05',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://signalstructure.ai/blog/five-things-ai-gets-wrong',
      },
      keywords: ['AI errors', 'AI hallucinations', 'business information', 'AI accuracy', 'local business'],
      articleSection: 'Education',
      wordCount: 1100,
      inLanguage: 'en-US',
    },
  },
  {
    slug: 'day-one-signal-score-zero',
    title: 'Day One: My Signal Score Is Zero. Here Is What I Am Doing About It.',
    date: '2026-02-28',
    author: 'Signal & Structure AI',
    pillar: 'Company & Culture',
    description:
      'We ran our own business through the Signal Score methodology. The result was zero. This is what it looks like when AI has no idea you exist.',
    readTime: '4 min read',
    content: [
      'We built a system that measures how well AI platforms know about a business. Then we ran ourselves through it. The result was zero out of 100.',
      'Not low. Not concerning. Zero.',
    ],
    sections: [
      {
        heading: 'Why We Tested Ourselves',
        paragraphs: [
          'Signal & Structure AI exists to help businesses become discoverable by AI. We built the methodology, defined the scoring system, and created the tools to measure it. Before we could credibly tell another business what their score means, we needed to know our own.',
          'So we ran the full audit. Five AI platforms. Six scoring categories. No shortcuts, no special treatment, no rounding up. The same exact process we use with clients.',
          'The result was honest and uncomfortable.',
        ],
      },
      {
        heading: 'What the Audit Found',
        paragraphs: [
          'We asked ChatGPT, Claude, Gemini, and the other major AI platforms about Signal & Structure AI. None of them knew who we were. None of them could describe what we do. None of them recommended us for anything.',
          'That is what a zero looks like. It is not that AI got our information wrong. It is that AI had no information at all. We were invisible across every platform.',
          'Every single one of our six scoring categories came back at zero or near zero. The website existed, but AI could not make sense of it. There was no presence on any platform that AI pulls from. There were no signals for AI to cross-reference. Nothing.',
        ],
      },
      {
        heading: 'Why This Actually Matters',
        paragraphs: [
          'If a company that specializes in AI discoverability starts at zero, what does that tell you about the average local business?',
          'It tells you this problem is structural, not reputational. Our business is real. Our methodology works. Our services deliver results. But none of that matters if the information is not set up in a way AI platforms can find and process.',
          'A zero score does not mean a bad business. It means the signals are missing. And signals are fixable.',
        ],
      },
      {
        heading: 'What Happens Next',
        paragraphs: [
          'We are giving ourselves 90 days to go from 0 to 75 or higher. We will share the results publicly. The score changes, the before-and-after comparisons, the milestones along the way.',
          'We are not going to share every step of the process. That is our methodology and it is what our clients pay for. But we are going to show what is possible when the right work gets done in the right order.',
          'If you have ever wondered whether AI knows your business exists, the answer might be the same as ours was. And if that is the case, the question is not whether to fix it. It is how long you are comfortable being invisible.',
        ],
      },
    ],
    cta: {
      text: 'Get your Signal Score and find out what AI actually says about your business.',
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': 'https://signalstructure.ai/blog/day-one-signal-score-zero#article',
      headline: 'Day One: My Signal Score Is Zero. Here Is What I Am Doing About It.',
      description: 'We ran our own business through the Signal Score methodology. The result was zero. This is what it looks like when AI has no idea you exist.',
      datePublished: '2026-02-28',
      dateModified: '2026-02-28',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://signalstructure.ai/blog/day-one-signal-score-zero',
      },
      keywords: ['Signal Score', 'AI visibility', 'zero score', 'AI discoverability journey', 'business case study'],
      articleSection: 'Company & Culture',
      wordCount: 750,
      inLanguage: 'en-US',
    },
  },
  {
    slug: 'what-is-a-signal-score',
    title: 'What Is a Signal Score? And Why Your Business Needs One',
    date: '2026-02-24',
    author: 'Signal & Structure AI',
    pillar: 'Education',
    description:
      'A Signal Score measures how accurately AI platforms represent your business. Learn what it tests, why it matters, and what most businesses score.',
    readTime: '6 min read',
    content: [
      'AI platforms are sending referrals in your industry every day. When someone asks ChatGPT, Claude, or Gemini for a recommendation, those platforms give direct answers with names, descriptions, and reasons to choose one business over another.',
      'The question is whether your business is one of them. And if it is, whether the information is actually correct.',
    ],
    sections: [
      {
        heading: 'A Signal Score Measures What AI Knows About You',
        paragraphs: [
          'A Signal Score\u2122 is a 0 to 100 measurement of how accurately and consistently AI platforms represent your business. It is not a vanity metric. It is a diagnostic tool that tells you exactly where you stand in the AI referral ecosystem.',
          'The score tests your business across the leading AI platforms including ChatGPT by OpenAI, Claude by Anthropic, and Google Gemini. Each platform accesses and processes business information differently, which is why testing across multiple platforms matters.',
          'Most businesses score below 40 before any optimization. Many score zero. That does not mean they are bad businesses. It means their information is not set up for how AI looks for it.',
        ],
      },
      {
        heading: 'The 6 Categories That Make Up Your Score',
        paragraphs: [
          'Your Signal Score\u2122 breaks down into 6 measurable categories. Each one represents a different way AI finds and evaluates your business.',
          'Schema and Structure measures whether your website uses structured data markup that AI can parse directly. Google Business Profile checks whether your listing is claimed, complete, and consistent. NAP Consistency tracks whether your name, address, and phone number match across every platform where your business appears.',
          'Content for AI evaluates whether your website content is organized in a way AI platforms can easily extract and reference. AI Presence measures whether AI platforms actually mention your business when asked relevant questions. Technical Infrastructure looks at your website speed, mobile readiness, and overall technical health.',
          'When one of these categories scores low, it creates a specific gap in how AI understands your business. The score tells you exactly which gap to fix first.',
        ],
      },
      {
        heading: 'Why This Matters Right Now',
        paragraphs: [
          'People are not just Googling anymore. They are asking AI for direct recommendations and getting direct answers. This is not a trend that might happen in the future. It is happening right now, millions of times a day.',
          'When someone asks "Who is the best marketing agency in Durham, NC?" they are not getting a list of links. They are getting a curated answer with specific names and reasons. If your business is not in that answer, you are losing referrals you never even knew existed.',
          'The businesses that show up in AI recommendations are not necessarily the best in their field. They are the ones whose information is the most structured, consistent, and accessible to AI platforms. That is the gap a Signal Score\u2122 identifies and helps you close.',
        ],
      },
      {
        heading: 'What Happens When You Know Your Score',
        paragraphs: [
          'A Signal Score\u2122 gives you three things. First, a baseline. You know exactly where you stand today, not based on a guess, but based on real data from real AI platforms giving real answers about your business.',
          'Second, a priority list. The category breakdown shows you which areas need attention first. If your schema is at zero but your content scores well, you know where to focus.',
          'Third, a way to measure progress. After making changes, you re-test and compare. The score moves or it does not. There is no ambiguity about whether the work is having an impact.',
        ],
      },
    ],
    cta: {
      text: 'Get your Signal Score and find out where you stand.',
      href: '/signal-score-report',
      buttonLabel: 'Get Your Signal Score',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': 'https://signalstructure.ai/blog/what-is-a-signal-score#article',
      headline: 'What Is a Signal Score? And Why Your Business Needs One',
      description: 'A Signal Score measures how accurately AI platforms represent your business. Learn what it tests, why it matters, and what most businesses score.',
      datePublished: '2026-02-24',
      dateModified: '2026-02-24',
      author: { '@id': 'https://signalstructure.ai/about#lenise-kenney' },
      publisher: { '@id': 'https://signalstructure.ai/#organization' },
      isPartOf: { '@id': 'https://signalstructure.ai/blog/#blog' },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://signalstructure.ai/blog/what-is-a-signal-score',
      },
      keywords: ['Signal Score', 'AI discoverability', 'business visibility', 'AI platforms', 'ChatGPT', 'Claude', 'Gemini'],
      articleSection: 'Education',
      wordCount: 1000,
      inLanguage: 'en-US',
    },
  },
];

// Today's date (YYYY-MM-DD) in Eastern time, where the blog's Mondays are set.
export function todayInEastern(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

// A post goes live on its date. The site is static, so a post pushed early
// stays hidden until a build on or after that date (the weekly Monday rebuild).
export function isPublished(post: Pick<BlogPost, 'date'>, now: Date = new Date()): boolean {
  return post.date <= todayInEastern(now);
}

// Search engines may list Signal & Static posts. Every other post stays hidden
// from search but still opens (LT's choice, 2026-11-29). The page settings, the
// blog list links and the sitemap all use this rule, so they can't disagree.
export function isListedInSearch(post: Pick<BlogPost, 'pillar'>): boolean {
  return post.pillar === 'Signal & Static';
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug && isPublished(post));
}

export function getAllPosts(): BlogPost[] {
  return blogPosts
    .filter((post) => isPublished(post))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
