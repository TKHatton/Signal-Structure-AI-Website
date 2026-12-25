// Article text for "What Changed in the Fine Print: October to December 2026" (Terms of Visibility, Q4 2026 report).
// Generated from Terms-Of-Visibility/research/what-changed-2026/drafts/what-changed-2026-v4.md
// by build_site_content.py. Edit the draft and regenerate rather than editing by hand.

export type Block =
  | { type: 'p'; lead: string; text: string }
  | { type: 'list'; items: { lead: string; text: string }[] }
  | { type: 'chart'; n: number };

export type Section = { number: string; title: string; blocks: Block[] };

export const ARTICLE: {
  title: string;
  subtitle: string;
  intro: Block[];
  sections: Section[];
  charts: Record<string, { caption: string; description: string }>;
  sources: { text: string; url: string }[];
} = {
  "title": "What Changed in the Fine Print: October to December 2026",
  "subtitle": "The fourth-quarter report. Changes to platform terms and policies from the last three months, in plain words.",
  "intro": [
    {
      "type": "p",
      "lead": "",
      "text": "This report covers October, November and December 2026. Every quote comes from a dated copy of the platform’s own page. It’s a plain reading of what the pages say, not legal advice."
    },
    {
      "type": "chart",
      "n": 1
    },
    {
      "type": "chart",
      "n": 2
    }
  ],
  "sections": [
    {
      "number": "1",
      "title": "Google Cloud (October 12): your AI agents follow Google’s rules, and you cover Google if they don’t",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "Google updated its Cloud Terms of Service and Service Specific Terms, effective October 12, and added new Agentic AI Responsible Use Guidelines. In its notice to account holders, Google says the update makes clear “that our use restrictions apply to your AI agents” and adds “an indemnity of Google if your AI agents violate our Acceptable Use Policy.”"
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "An indemnity is a promise to cover the other side’s costs. If an AI agent you run on Google Cloud breaks Google’s Acceptable Use Policy, you’ve agreed to cover Google."
        }
      ]
    },
    {
      "number": "2",
      "title": "OpenAI Business Hub (November 9 to 18): the terms changed nine days after launch",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "OpenAI opened Business Hub on November 10, so businesses could manage how ChatGPT describes them. The first terms, dated November 9, asked a business and its affiliates to “irrevocably and perpetually covenant and agree not to assert or commence” a list of claims against OpenAI. That list reached into the business’s own website."
        },
        {
          "type": "p",
          "lead": "",
          "text": "On November 18, three days after I published my paper on those terms, that section was gone. Two new things replaced it. A business that turns on a Business Agent releases OpenAI “from any claims arising from your Business Agent.” The definition of your data now includes material “otherwise used by OpenAI,” on top of what you hand over."
        },
        {
          "type": "p",
          "lead": "What stayed.",
          "text": "OpenAI may show a listing for your business “regardless of whether you claim, manage, or cease managing it.”"
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "Your business can have a listing in ChatGPT whether or not you claim it. Claiming it means agreeing to these terms, so read them first."
        },
        {
          "type": "chart",
          "n": 3
        }
      ]
    },
    {
      "number": "3",
      "title": "Google (November 24): new rules for AI tools that connect to your account",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "On November 24, Google added rules for AI tools in two places."
        },
        {
          "type": "p",
          "lead": "",
          "text": "The Google Cloud terms gained Section 17. An outside tool may not “Store any Google Technical Information for more than 30 days,” and Google “will have no responsibility or liability” for what an outside tool does."
        },
        {
          "type": "p",
          "lead": "",
          "text": "The new Workspace AI Tools Addendum covers Gmail, Drive and Calendar. Any AI agent that reaches that data “must use a Google MCP,” which is Google’s own connection point."
        },
        {
          "type": "p",
          "lead": "When.",
          "text": "The pages don’t show a start date. Google’s notice to account holders gives January 1, 2027 for the Cloud rules and February 1, 2027 for the Workspace rule."
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "If an AI assistant reads your business email, files or calendar, check that its maker has moved to Google’s connection before February 1. If the tool causes a problem, Google’s terms say it’s not Google’s problem."
        }
      ]
    },
    {
      "number": "4",
      "title": "Custom GPTs and Gems ended (December 11 and 17)",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "OpenAI retired Custom GPTs on December 11. Their public links stopped working, and their users didn’t carry over. Google removed personal Gems on December 17 and turned them into skills, and each skill had to be reviewed and saved before it would run."
        },
        {
          "type": "p",
          "lead": "What people asked me.",
          "text": "Before the retirement, the questions I got weren’t about people’s own GPTs. They were about GPTs other people had built, ones they used every week and didn’t want to lose. My answer was to save their chats and build their own version, so the tool belongs to them."
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "A tool that lives inside someone else’s platform ends on that platform’s date."
        }
      ]
    },
    {
      "number": "5",
      "title": "OpenAI (December 14): agents can now email people for you, and the consent is yours",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "OpenAI updated its Service Terms on December 14 with a new line: “Dots may communicate with others on your behalf, including by email.” The next sentence says, “You must obtain any permissions and consents required by applicable law in connection with your use of these features.”"
        },
        {
          "type": "p",
          "lead": "Backed by a regulator.",
          "text": "In November, the UK Information Commissioner’s Office reached the same answer for AI in advertising. It wrote, “An organisation can’t transfer its responsibility by having an agentic AI system handle campaign activities or optimisation.”"
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "When an AI agent contacts your customers, the law treats it as you contacting them."
        },
        {
          "type": "chart",
          "n": 4
        }
      ]
    },
    {
      "number": "6",
      "title": "OpenAI Skydive (December 14): an assistant that sees your screen",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "OpenAI launched Skydive on December 14. It runs in the ChatGPT app on a Mac, sees the screen as live video, hears you, and clicks and types for you. At launch it was open to Pro users outside the European Economic Area, the United Kingdom and Switzerland, and to Business Premium users everywhere."
        },
        {
          "type": "p",
          "lead": "The promise and the exceptions.",
          "text": "OpenAI says it doesn’t keep the video or audio and doesn’t train on Skydive data. The announcement then says, “We may retain a transcript of what was prompted or said to Skydive, a text-based summary of what was on screen, and a record of Skydive’s actions if our safety checks flag a concern.” The help page adds that a chat Skydive opens in ChatGPT follows your regular ChatGPT training settings."
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "Skydive sees whatever is on your screen, including client files and your inbox. OpenAI’s own developer guide tells builders of this kind of tool, “Use an isolated browser or VM and an allow list of sites and actions.”"
        }
      ]
    },
    {
      "number": "7",
      "title": "Anthropic (December 18): Claude will block some AI research, and it admits a hidden change in June",
      "blocks": [
        {
          "type": "p",
          "lead": "What changed.",
          "text": "On December 18, Anthropic said, “Starting with our next Opus model, we will block research on pretraining, the first stage of building large language models (LLMs).” The blocks cover pretraining data, tokenizers, model architectures, optimizers and scaling. Anthropic says they “will apply to all users by default.”"
        },
        {
          "type": "p",
          "lead": "What’s not blocked.",
          "text": "Anthropic says it isn’t targeting coding and machine-learning work on models other than LLMs, naming “financial models, recommendation systems, or fraud prevention tools” as examples. Blocked work moves to an earlier Claude model, and the block is shown to the user."
        },
        {
          "type": "p",
          "lead": "The part that set off the cancellations.",
          "text": "In the same post, Anthropic wrote that “in June, we launched a safeguard that weakened Claude’s responses without telling users when it affected their requests.” It called that “the wrong choice.” Press reports describe developers cancelling their subscriptions in protest. I found no official numbers on how many."
        },
        {
          "type": "p",
          "lead": "What it means for you.",
          "text": "Most small businesses won’t touch these blocks. The June admission matters more. A tool you pay for changed how it answered some requests, and users weren’t told when it happened."
        }
      ]
    },
    {
      "number": "8",
      "title": "Coming in 2027",
      "blocks": [
        {
          "type": "list",
          "items": [
            {
              "lead": "January 1:",
              "text": "Google’s Cloud rules for AI tools start, according to Google’s notice."
            },
            {
              "lead": "January:",
              "text": "California’s Opt Me Out Act takes effect. The state’s privacy agency says Californians “will see new privacy options in web browsers.”"
            },
            {
              "lead": "February 1:",
              "text": "Google enforces its Workspace rule for AI agents, according to Google’s notice."
            },
            {
              "lead": "April 1:",
              "text": "Google starts charging Workspace projects on its higher-usage tier for use above the daily free allowances, according to Google’s notice."
            },
            {
              "lead": "Not yet law:",
              "text": "On October 21, European Union governments agreed their position on the Digital Omnibus. The European Parliament’s tracker says it “adds more purposes that don’t require consent, as a consequence fewer cookie banners.” Parliament hasn’t voted."
            }
          ]
        },
        {
          "type": "chart",
          "n": 5
        }
      ]
    },
    {
      "number": "",
      "title": "How platforms tell you about changes",
      "blocks": [
        {
          "type": "p",
          "lead": "",
          "text": "OpenAI’s Terms of Use promise 30 days’ notice for changes that “materially adversely impact you.” For everything else, “all other changes will be effective as soon as we post them to our website.” The platform decides which changes count as harmful. The next report covers January to March 2027 and comes out in the first week of April."
        },
        {
          "type": "p",
          "lead": "",
          "text": "---"
        }
      ]
    }
  ],
  "charts": {
    "1": {
      "caption": "Chart 1. October to December 2026",
      "description": "A timeline of the twelve changes in this report, top to bottom in date order. October 12: Google Cloud says you cover Google if your AI agent breaks its rules. October 21: EU governments agree their position on the Digital Omnibus. November 9: Business Hub’s first terms, with a forever promise not to sue. November 13: the UK regulator says you can’t hand your responsibility to an AI agent. November 18: Business Hub terms revised. November 24: Google Cloud adds rules for AI tools, and Google Workspace says AI agents must use a Google MCP. December 11: Custom GPTs retired. December 14: OpenAI’s new rule that its agents can email people for you, and Skydive launches. December 17: personal Gems removed. December 18: Claude will block some AI research, and Anthropic admits its June change. Each dot is colored by company: gold for OpenAI, green for Google, coral for Anthropic, lavender for regulators."
    },
    "2": {
      "caption": "Chart 2. Who made the changes",
      "description": "A bar chart of the items in this report by company. OpenAI has 5, Google has 4, regulators have 2 (the EU and the UK), and Anthropic has 1. A note says it counts only what this report covers, not every change each company made."
    },
    "3": {
      "caption": "Chart 3. Business Hub terms, before and after",
      "description": "Two columns. The November 9 column lists a forever promise not to sue OpenAI over a list of claims, that the list reached into your own website, and that OpenAI may show your listing whether or not you claim it. The November 18 column marks the forever promise as gone, adds two new items (turning on a Business Agent releases OpenAI from claims about it, and “your data” includes material “otherwise used by OpenAI”), and marks the listing line as the same."
    },
    "4": {
      "caption": "Chart 4. When an AI agent acts, who is responsible?",
      "description": "Five cards, each with a short quote. Google Cloud Terms of Service, October 12: “an indemnity of Google if your AI agents violate our Acceptable Use Policy.” OpenAI Service Terms, December 14: “You must obtain any permissions and consents required by applicable law.” OpenAI Business Hub, November 18: you “irrevocably release OpenAI” from “any claims arising from your Business Agent.” Google Cloud, Section 17, November 24: “Google will have no responsibility or liability.” The UK Information Commissioner’s Office, November 13: “An organisation can’t transfer its responsibility.” A gold band across the bottom reads: All five put the responsibility on you."
    },
    "5": {
      "caption": "Chart 5. Dates to know in 2027",
      "description": "Five cards in a row. January 1: Google Cloud rules for AI tools start. January: California’s Opt Me Out Act takes effect. February 1: Google enforces its Workspace rule for AI agents. April 1: Google starts charging heavy Workspace use. Not yet: the EU Digital Omnibus, which Parliament hasn’t voted on. A note says the next report covers January to March 2027 and comes out the first week of April."
    }
  },
  "sources": [
    {
      "text": "Google Cloud Terms of Service (sections 3.3 and 13.2), and Google’s October 2026 notice to account holders",
      "url": "https://cloud.google.com/terms"
    },
    {
      "text": "Google Cloud Service Specific Terms (Section 17), and Google’s November 2026 notice to account holders",
      "url": "https://cloud.google.com/terms/service-terms"
    },
    {
      "text": "Google Workspace AI Tools Addendum, and Google’s November 24, 2026 notice to account holders",
      "url": "https://workspace.google.com/terms/ai-tools/"
    },
    {
      "text": "OpenAI Businesses in ChatGPT Terms, November 9, 2026 version (Wayback Machine copy)",
      "url": "https://web.archive.org/web/20261113075236/https://openai.com/policies/businesses-in-chatgpt-terms/"
    },
    {
      "text": "OpenAI Businesses in ChatGPT Terms, November 18, 2026 version",
      "url": "https://openai.com/policies/businesses-in-chatgpt-terms/"
    },
    {
      "text": "OpenAI Service Terms, December 14, 2026",
      "url": "https://openai.com/policies/service-terms/"
    },
    {
      "text": "OpenAI, Meet Skydive (announcement)",
      "url": "https://openai.com/index/meet-skydive/"
    },
    {
      "text": "OpenAI Help Center, Skydive",
      "url": "https://help.openai.com/articles/20001745"
    },
    {
      "text": "OpenAI developer guide, computer use",
      "url": "https://developers.openai.com/api/docs/guides/tools-computer-use.md"
    },
    {
      "text": "OpenAI Terms of Use",
      "url": "https://openai.com/policies/terms-of-use/"
    },
    {
      "text": "Anthropic, Expanding safeguards on AI research (December 18, 2026)",
      "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research"
    },
    {
      "text": "UK Information Commissioner’s Office, AdTech 3.0: Online advertising in the age of LLMs and agentic AI (November 13, 2026)",
      "url": "https://ico.org.uk/media2/nt4jmexg/adtech-3-0-202611.pdf"
    },
    {
      "text": "California Privacy Protection Agency, Governor signs the California Opt Me Out Act (AB 566)",
      "url": "https://cppa.ca.gov/announcements/2025/20251008_2.html"
    },
    {
      "text": "European Parliament Legislative Train, the Digital Omnibus",
      "url": "https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package"
    }
  ]
};
