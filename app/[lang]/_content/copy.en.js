// Every English word on the site. The pages in ../_pages/ lay these out; the
// Arabic and Kurdish files beside this one have exactly the same shape.

export default {
  role: 'Computer Engineering Student',

  more: 'Read more',

  // The request builder's shared wording: what can be asked for, the
  // field hints, the send labels and the words the message is made of.
  ticket: {
    customerHint: 'Your name or business',
    jobs: {
      idea: 'Help with an idea',
      website: 'Website',
      pos: 'Till or POS system',
      system: 'Stock and records system',
      print: 'Menu, profile, packaging or video',
      hire: 'Job or internship offer',
    },
    details: 'Details',
    detailsHint: 'What do you need, and by when?',
    send: 'Send on WhatsApp',
    email: 'Email it instead',
    call: 'Call',
    copyLabel: 'Your message',
    message: { hello: 'Hello Mustafa,', from: 'This is', need: 'I need:', join: ', ' },
  },

  // The first screen: what a visitor may need (`tile` in the strip, then
  // `title` and `text` beside the blocks), in the order of lib/needs.js.
  showroom: {
    ask: 'What do you need it to do?',
    start: 'Start a request',
    examples: 'See examples',
    needs: {
      idea: {
        tile: 'Your idea',
        title: 'Bring me the problem',
        text: 'Every project is different, and that is the part I like. I work out what it needs, then build it.',
      },
      found: {
        tile: 'Get found',
        title: 'Get found',
        text: 'A place online that says who you are, in every language your customers speak.',
      },
      sell: {
        tile: 'Sell',
        title: 'Sell without the chaos',
        text: 'Orders, payments and receipts in one place, even when the internet is down.',
      },
      track: {
        tile: 'Keep track',
        title: 'Keep track of it all',
        text: 'Stock, orders and numbers that add up, instead of notebooks and memory.',
      },
      explain: {
        tile: 'Explain it',
        title: 'Make it clear',
        text: 'Menus, company profiles, packaging and videos people understand quickly.',
      },
    },
  },

  // The clients, by the ids in lib/clients.js, and what was made for each.
  clients: {
    title: 'Clients',
    items: {
      ellin: { name: 'Ellin Company', work: 'Website, business card, letterhead and company profile' },
      brightVolition: { name: 'Bright Volition', work: 'Website and company profile' },
      chrispy: { name: 'Chrispy', work: 'Menus, menu website, bag design and till' },
      krofi: { name: 'Krofi', work: 'Rebrand, printed menu, wall board and till' },
      warPharmacy: { name: 'War Pharmacy', work: 'Till and kit box design' },
    },
  },

  // The work on the home page: the cards (by the ids in lib/jobs.js), the
  // lines under them, and the two exhibits the cards open.
  examples: {
    title: 'Work examples',
    lead: 'Real things I have made. Open one and use it.',
    open: 'Try it',
    cards: {
      ellinSite: 'A contractor’s website in three languages',
      qasa: 'A sample shop system you can ring up a sale on',
      bvSite: 'An engineering firm’s website in three languages',
    },
    rows: [
      ['Krofi', 'Rebrand and printed menu for a sweets kiosk'],
      ['Chrispy', 'Printed menu, menu website and till for a street-food kiosk'],
    ],
    sites: {
      title: 'Two client websites',
      text: 'Ellin Company and Bright Volition. Change the language or the size and look round.',
    },
    till: {
      title: 'Ring up a sale',
      text: 'Qasa is a sample shop system I built. Pick a product, take the money and print the receipt.',
    },
  },

  // The site viewer.
  viewer: {
    sites: 'Client sites',
    language: 'Language',
    languages: { en: 'English', ar: 'Arabic', ku: 'Kurdish' },
    size: 'Size',
    sizes: { desktop: 'Desktop', phone: 'Phone' },
    visit: 'Visit the site',
    newTab: '(opens in a new tab)',
    // Added to a site's alt text for the screenshot on show.
    shot: {
      en: ', in English',
      ar: ', in Arabic, laid out right to left',
      ku: ', in Kurdish, laid out right to left',
      phone: ', on a phone screen',
    },
    // Each mark repeats one fact `jobs` already states about the site.
    marks: {
      ellin: {
        work: 'Design, build, deployment and hosting',
        languages: 'In English, Arabic and Kurdish',
        client: 'For a construction contractor',
      },
      bv: {
        hosting: 'Moved to new hosting with every old link still working',
        languages: 'Company website in three languages',
        client: 'Rebuilt for an industrial supply and engineering firm',
      },
    },
    ask: 'Want a site like this?',
  },

  // The request builder's own words. Its choices, field hints and message
  // wording are in `ticket`, above.
  request: {
    title: 'Start a request',
    lead: 'Choose what you need and your message is written as you go. The site sends nothing itself: the message opens in your own WhatsApp or email.',
    need: 'What do you need?',
    optional: 'optional',
    blank: 'Your message appears here as you write it.',
    subject: 'Request from your website',
  },

  home: {
    allJobs: 'All projects',
  },

  jobs: {
    ellinSite: {
      name: 'Ellin Company',
      job: 'Company website in three languages',
      done: 'Design, build, deployment and hosting for a construction contractor, in English, Arabic and Kurdish.',
      alt: 'Home page of the Ellin Company website',
    },
    bvSite: {
      name: 'Bright Volition',
      job: 'Company website in three languages',
      done: 'Rebuilt for an industrial supply and engineering firm, then moved to new hosting with every old link still working.',
      alt: 'Home page of the Bright Volition website',
    },
    chrispySite: {
      name: 'Chrispy',
      job: 'Menu website',
      done: 'One-page menu for a street-food kiosk’s Instagram link, in Kurdish and English, with a builder that adds up an order as you tap.',
    },
    qasa: {
      name: 'Qasa POS',
      job: 'Sample point-of-sale system',
      done: 'A sample till that shows what I can build for a business: sales, stock, shifts and reports in Kurdish, Arabic and English, working without internet.',
      alt: 'The sell screen of the Qasa point-of-sale system',
    },
    chrispyPos: {
      name: 'Chrispy POS',
      job: 'Point\u2060-\u2060of\u2060-\u2060sale system for a street\u2060-\u2060food kiosk',
      done: 'Qasa rebuilt around the kiosk: its own menu and prices, add-ons, kitchen tickets, cash drawer and daily reports.',
    },
    krofi: {
      name: 'Krofi',
      job: 'Rebrand and printed menu',
      done: 'Logo, colours, Kurdish and English type, product mockups and a printed menu for a sweets kiosk.',
    },
    chrispyMenu: {
      name: 'Chrispy',
      job: 'Printed menu',
      done: 'Four A4 pages in English and Kurdish, with the Kurdish pages laid out as a true right-to-left mirror.',
    },
    ellinCard: {
      name: 'Ellin Company',
      job: 'Business card',
      done: 'Double-sided cards in Arabic, Kurdish and English, delivered as print-shop files.',
    },
    ellinProfile: {
      name: 'Ellin Company',
      job: 'Company profile',
      done: 'Company profile design for a construction firm, produced in Canva.',
    },
    bvProfile: {
      name: 'Bright Volition',
      job: 'Company profile',
      done: 'A 24-page profile in English, plus an Arabic edition rebuilt page by page as a right-to-left mirror.',
    },
  },

  projects: {
    title: 'Projects',
    lead: 'Websites, software, menus and print work built for real businesses.',
    groups: { website: 'Websites', software: 'Software', print: 'Print' },
  },

  qasa: {
    role: 'A sample point-of-sale system',
    lead: 'Qasa is a sample till I built to show what I can make for a business. It runs on the shop’s own computer, works in Kurdish, Arabic and English, and needs no internet connection or account. For a client, I build a version of it around how they sell.',
    // [label, value, machine string?]
    facts: [
      ['Runs on', 'Windows · Linux · macOS', true],
      ['Languages', 'Kurdish · Arabic · English'],
      ['Fits', 'Shops · restaurants · kiosks'],
      ['Checked by', 'Over 100 automated tests'],
    ],
    money: {
      heading: 'Built for how shops here take money',
      rows: [
        [
          'Dinars, rounded the way cash works',
          'Totals are rounded to the nearest 250 dinars, so the amount on the screen is an amount a customer can actually hand over.',
        ],
        [
          'Dollars at the shop’s own rate',
          'Customers can pay in dollars at the rate the shop sets. The change comes back in dinars.',
        ],
        ['Customer debt accounts', 'A sale can go on a customer’s account, and the shop can see who owes what.'],
        [
          'Receipts that print Kurdish correctly',
          'Receipts are drawn as an image before printing, so Kurdish and Arabic come out right on inexpensive thermal printers.',
        ],
      ],
    },
    rtl: {
      heading: 'Right to left',
      alt: 'The same sell screen in Kurdish, mirrored: navigation on the right, the order on the left',
      text: 'The whole screen mirrors for Kurdish and Arabic. Navigation moves to the right and the order to the left. Prices stay in the same digits and the same typeface in every language, so a cashier reads them the same way.',
    },
    inside: {
      heading: 'What is in it',
      alt: 'Qasa’s reports screen with sales totals, a sales-by-hour chart and best sellers',
      caption: 'Reports, with export to Excel.',
      rows: [
        ['Sell', 'Product grid, search, barcode scanner, sizes, discounts, hold and recall.'],
        ['Pay', 'Cash in dinars or dollars, card, wallet, on account, or split between them.'],
        ['Tables', 'Running orders per table, dine-in, takeaway and delivery, kitchen tickets.'],
        ['Stock', 'Products and categories, receiving, counting, low-stock warnings.'],
        ['Shifts', 'Opening cash, cash in and out with a reason, end-of-shift count and report.'],
        ['Reports', 'Sales by hour, product, category, payment method and staff, with export to Excel.'],
        ['Staff', 'Owner, manager and cashier roles. A manager’s PIN approves discounts, voids and refunds.'],
        [
          'Safety',
          'Daily backups with restore, automatic lock when the till is left alone, a pause after repeated wrong PINs.',
        ],
      ],
    },
    client: 'Built for a client',
  },

  about: {
    title: 'About',
    name: 'Name',
    rows: [
      ['Currently', 'Computer Engineering student at Tishk International University, Erbil.'],
      [
        'What I do',
        'I work out what a business needs, then build it: websites, software for selling and keeping track, menus, company profiles, packaging and videos.',
      ],
      [
        'Why',
        'Motivated by understanding systems end-to-end — from website code to hardware internals — and by solving practical, real-world problems.',
      ],
      ['Languages', 'English, Arabic and Kurdish.'],
    ],
  },

  contact: {
    title: 'Contact',
    lead: 'Available to help build your next project.',
    open: 'Open to internship opportunities, freelance work, and collaboration.',
    direct: 'Direct',
    email: 'Email',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    send: {
      heading: 'What to send',
      rows: [
        ['An idea', 'What goes wrong today, who it happens to, and what you want instead.'],
        ['Website', 'What the business does, which languages it needs, and when it should be live.'],
        ['Till or POS system', 'What you sell, how many counters you have, and which receipt printer you use.'],
        ['Stock and records', 'What you count or write down now, who does it, and the numbers you want to see.'],
        ['Menu, print or video', 'What it has to explain, who will see it, which languages it needs, and the date you need it by.'],
      ],
    },
  },

  // Section 7 features. Each slot is filled by the step that builds it.
  // Link previews: the description of the picture a shared link shows.
  // {page} is the page's name as the picture prints it.
  preview: {
    home: 'The name Mustafa with a set of coloured blocks',
    page: 'The name Mustafa and the page name {page} with a set of coloured blocks',
  },
  // The command menu (the search button in the header, or Ctrl+K). Pages,
  // examples, languages and Effects take the words the site already uses for
  // them.
  menu: {
    name: 'Search',
    hint: 'Pages, examples and more',
    pages: 'Pages',
    settings: 'Settings',
    copyEmail: 'Copy the email address',
    copied: 'Copied',
    none: 'Nothing matches.',
  },
  // The page the service worker shows, while there is no connection, for a
  // page it has not saved. scripts/offline.mjs sets these into
  // scripts/offline.html at build time.
  offline: {
    title: 'No connection | Mustafa Deari Ahmed',
    heading: 'No connection.',
    text: 'This page is not saved on this device yet. The home page and the pages you have visited before work without internet.',
    retry: 'Try again',
  },
};
