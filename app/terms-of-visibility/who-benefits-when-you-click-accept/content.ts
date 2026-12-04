// Article text for "Who Benefits When You Click Accept?" (Terms of Visibility, December 4, 2026).
// Generated from Terms-Of-Visibility/research/cookies-deep-dive-2026-12-03/drafts/cookies-article-v8-final.md.
// Edit the draft and regenerate rather than editing by hand.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'graphic'; columns: { place: string; text: string }[] };

export type Section = { number: string; title: string; blocks: Block[] };

export const ARTICLE: {
  title: string;
  subtitle: string;
  intro: string[];
  sections: Section[];
  closing: string;
  sources: { text: string; url: string | null }[];
} = {
  "title": "Who Benefits When You Click Accept?",
  "subtitle": "What I found when I finally looked up what cookie banners are asking.",
  "intro": [
    "In a comedy I watched a few months back, a character makes a big, dramatic farewell, and their last words are something like “never accept the cookies,” or maybe “always reject the cookies.” I can’t recall the name of the movie, but I remember that line.",
    "That line stuck because I’d been clicking accept on every cookie banner since 2018, the year Europe’s big privacy law took effect and those banners multiplied across the web. I even taught other people to do it, including my parents and grandparents as they were getting familiar with the World Wide Web. Whenever a cookie banner popped up, I told them to click accept. I honestly thought a web page wouldn’t load right without cookies.",
    "After hearing that line, I switched to clicking reject all, every time, still with no idea what I was rejecting. Rejecting everything without knowing why isn’t much smarter than accepting everything without knowing why. I was still making the choice blind, and the not knowing kept nagging at me.",
    "Today the curiosity got the best of me. I went to the source documents, including the laws, the regulators’ rulings, the browser companies’ own help pages, and the inventor’s own account of why cookies exist. What follows is what I found and what I think about it."
  ],
  "sections": [
    {
      "number": "1",
      "title": "What a cookie is",
      "blocks": [
        {
          "type": "p",
          "text": "A cookie is a tiny line of text that a website hands your browser to hold onto and show again on your next visit. The text inside a cookie is usually a random ID number. Your actual history with the company lives on the company’s own computers, matched to that ID number, the way a coat check works. You hold the ticket, and the company holds the coat."
        },
        {
          "type": "p",
          "text": "Cookies started with a shopping cart. In 1994, a team at Netscape couldn’t get online shopping to work, because the web forgot each visitor every time they clicked to a new page. A Netscape programmer named Lou Montulli invented the cookie to fix that problem. He has written that he designed cookies so each website could remember you only on its own site, because he didn’t want cookies to work as trackers."
        },
        {
          "type": "p",
          "text": "Advertising companies found a way around that design anyway. Websites pull in pieces from other companies, like ads and videos, and those outside companies can set cookies of their own, which are called third-party cookies. By 1996, advertising companies were using third-party cookies to follow people from one website to the next. Montulli writes that the decision to keep third-party cookies switched on came down to him, and he kept them on, reasoning that advertisers would otherwise find a less visible way to track people. The first official cookie standard, published in 1997, said that kind of tracking should be switched off by default. Browser makers didn’t follow that advice, and Google’s Chrome browser still allows third-party cookies by default today."
        },
        {
          "type": "callout",
          "text": "The man who invented the cookie designed it so websites couldn’t track you from site to site."
        },
        {
          "type": "p",
          "text": "My old habit of clicking accept didn’t come out of thin air. If you turn off every cookie in your browser settings, sign-ins and shopping carts can break, and Chrome’s help page still warns that sites “may not work as expected” without cookies. The reject button on a cookie banner works differently. The reject button keeps the cookies a site needs to run and turns off the optional ones. I’d been guarding against a problem that the banner’s reject button never had."
        }
      ]
    },
    {
      "number": "2",
      "title": "What each button gives away",
      "blocks": [
        {
          "type": "p",
          "text": "Clicking accept all says yes to every purpose and every partner company on the banner’s list in one click. Europe’s top court ruled in 2019 that before you agree, a website has to tell you how long each cookie lasts and whether other companies can get to it. Clicking reject all keeps the cookies the site needs to work and turns off the rest. Choosing necessary only should leave you in the same place as reject all."
        },
        {
          "type": "p",
          "text": "Some cookie banners hide a second set of switches behind the Settings link, already flipped on and labeled “legitimate interest.” On those banners, clicking reject on the first screen can leave the second set of switches on, so a full no takes another trip into the settings. Europe’s data protection regulators flagged that setup as confusing when they reviewed cookie banners in 2023. That sounds like a no with a waiting period."
        },
        {
          "type": "p",
          "text": "Regulators have fined companies over banners that make saying no harder than saying yes. France fined Google 150 million euros and Facebook 60 million euros in January 2022, because refusing cookies on their sites took several clicks and accepting took one. California’s privacy rules call a banner that offers only “Accept All” and “More Information” unequal. We teach children from the time they’re small that no means no. Cookie banners still haven’t learned it."
        },
        {
          "type": "callout",
          "text": "That sounds like a no with a waiting period."
        },
        {
          "type": "p",
          "text": "The movie line turns out to be partly right. Accepting all cookies hands over permission in bulk, and changing your mind later doesn’t pull back data that was already shared. A cookie can’t hurt your computer the way a virus can, because a cookie is plain text and can’t run anything. That doesn’t make cookies harmless. If malware gets onto your computer, it can copy your sign-in cookies, and Google says criminals can use a stolen sign-in cookie to get past two-step sign-in. In 2023, the US Justice Department shut down a criminal marketplace called Genesis Market, which had sold data stolen from more than 1.5 million infected computers, including cookies that let buyers get into victims’ accounts."
        },
        {
          "type": "p",
          "text": "Rejecting cookies also doesn’t make you invisible online. Google’s own cookie page says people can keep seeing personalized ads through “other identifiers” unless they turn personalized ads off."
        }
      ]
    },
    {
      "number": "3",
      "title": "The rules depend on where you live",
      "blocks": [
        {
          "type": "p",
          "text": "The same click on a cookie banner means different things depending on where you live."
        },
        {
          "type": "graphic",
          "columns": [
            {
              "place": "European Union",
              "text": "Tracking starts off. A site needs your yes first, and taking it back has to be as easy as giving it."
            },
            {
              "place": "California",
              "text": "Tracking starts on. You can tell covered businesses to stop, by link or by one browser setting."
            },
            {
              "place": "Most of the US",
              "text": "Tracking starts on. There’s no general cookie rule, though about a dozen states let residents opt out."
            }
          ]
        },
        {
          "type": "p",
          "text": "In the European Union, tracking starts switched off. Websites need your consent before storing anything on your device that isn’t strictly necessary, and taking that consent back has to be as easy as giving it. The United Kingdom works in much the same way."
        },
        {
          "type": "p",
          "text": "California takes the opposite approach from Europe. In California, tracking is allowed until you tell a covered business to stop, either through a “Do Not Sell or Share My Personal Information” link or through a browser setting called Global Privacy Control, which sends that request to every site you visit. Starting in January 2027, every browser offered in California has to include a built-in setting that sends that signal."
        },
        {
          "type": "p",
          "text": "Most of the rest of the United States has no general cookie rule that I could find, and a federal privacy law doesn’t look close. A September 2026 news report quoted the managing director of the IAPP (International Association of Privacy Professionals), putting the odds of a federal privacy law passing this year at “vanishingly small.”"
        },
        {
          "type": "p",
          "text": "I’d rather the United States start where Europe does, with tracking switched off until a person chooses to turn it on. The off switch should be the default, and nobody should have to go hunting for it."
        }
      ]
    },
    {
      "number": "4",
      "title": "One habit worth starting",
      "blocks": [
        {
          "type": "p",
          "text": "Sign out of the accounts that matter to you. OWASP (the Open Worldwide Application Security Project), a nonprofit whose security guides many web developers follow, says that while you’re signed in, your sign-in cookie is temporarily as good as the strongest way the site checks who you are. In practice, that one small file stands in for your password and your two-step code. Logging out is supposed to end your signed-in session on the website’s side, and simply closing the browser tab doesn’t reliably do that."
        },
        {
          "type": "callout",
          "text": "While you’re signed in, your sign-in cookie works like your password."
        },
        {
          "type": "p",
          "text": "Signing out is also the simplest protection against the cookie theft described earlier. A stolen sign-in cookie only works while the session behind it is still open, and on a well-built site, signing out closes it."
        },
        {
          "type": "p",
          "text": "You can also see exactly which cookies a website has left on your computer, and that deserves a walkthrough of its own, one step at a time, so I’m saving it for another day."
        }
      ]
    }
  ],
  "closing": "The next time a cookie banner pops up, I hope you’ll ask why it’s there and who benefits from your answer.",
  "sources": [
    {
      "text": "Lou Montulli, “The reasoning behind Web Cookies” (May 14, 2013)",
      "url": "https://montulli.blogspot.com/2013/05/the-reasoning-behind-web-cookies.html"
    },
    {
      "text": "Degeling and others, “We Value Your Privacy ... Now Take Some Cookies: Measuring the GDPR’s Impact on Web Privacy,” NDSS Symposium (2019)",
      "url": "https://arxiv.org/abs/1808.05096"
    },
    {
      "text": "IETF (Internet Engineering Task Force), RFC 2109, the first cookie standard (February 1997)",
      "url": "https://www.rfc-editor.org/rfc/rfc2109.txt"
    },
    {
      "text": "Mozilla, “Using HTTP cookies,” MDN Web Docs (last modified November 17, 2026)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
    },
    {
      "text": "Google: Chrome Help on cookies; Privacy Sandbox update (April 22, 2025); “How Google uses cookies”; Chromium blog on cookie theft (April 2, 2024)",
      "url": "https://support.google.com/chrome/answer/95647"
    },
    {
      "text": "US Department of Justice, Genesis Market (April 5, 2023)",
      "url": "https://www.justice.gov/archives/opa/pr/criminal-marketplace-disrupted-international-cyber-operation"
    },
    {
      "text": "Court of Justice of the European Union, Planet49 (October 1, 2019)",
      "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62017CJ0673"
    },
    {
      "text": "European Data Protection Board, Cookie Banner Taskforce report (January 17, 2023)",
      "url": "https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf"
    },
    {
      "text": "CNIL (France’s data protection authority), fines against Google and Facebook (January 6, 2022)",
      "url": "https://web.archive.org/web/20230103192349/https://www.cnil.fr/en/cookies-cnil-fines-google-total-150-million-euros-and-facebook-60-million-euros-non-compliance"
    },
    {
      "text": "EU ePrivacy Directive, Article 5(3), as amended in 2009; GDPR (General Data Protection Regulation), Article 7(3)",
      "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02002L0058-20091219"
    },
    {
      "text": "California Consumer Privacy Act regulations (effective January 1, 2026); California Opt Me Out Act announcement (October 8, 2025)",
      "url": "https://cppa.ca.gov/announcements/2025/20251008_2.html"
    },
    {
      "text": "StateScoop, on federal privacy legislation (September 25, 2026)",
      "url": "https://statescoop.com/federal-privacy-law-highly-unlikely-in-2026-leaving-states-to-continue-setting-their-own-rules/"
    },
    {
      "text": "OWASP, Session Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
    }
  ]
};
