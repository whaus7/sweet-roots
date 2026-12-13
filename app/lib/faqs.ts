export type FaqItem = {
  question: string;
  answer: string;
};

/** Break an answer anywhere. Extra spaces and line breaks are ignored on the site. */
function answer(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

export const CSA_FAQS: FaqItem[] = [
  {
    question: "What is the CSA at Jord Haus Farms?",
    answer: answer(`
      CSA means community supported agriculture.
      You join the farm for a season of produce grown in Redmond,
      picked for pickup at the farm.
      Shares are seasonal vegetables and greens from the same beds
      we run with worms and living soil.
      Use the contact form to ask about the current season and how to join.
    `),
  },
  {
    question: "How do I join the CSA?",
    answer: answer(`
      Send a message through the contact form or call the farm.
      We do not publish share prices on the website.
      We will tell you what is open, how pickup works,
      and how to reserve a share.
    `),
  },
  {
    question: "Where and when is CSA pickup?",
    answer: answer(`
      Pickup is at Jord Haus Farms, 15410 NE 124th St, Redmond, WA 98052.
      The farm is open Monday to Friday, 10:30 AM to 2 PM,
      and closed Saturday and Sunday.
      We confirm your pickup window when you join.
    `),
  },
  {
    question: "What is in a CSA share?",
    answer: answer(`
      Shares follow the beds: what is ready that week.
      Expect seasonal produce from the Redmond farm,
      not a fixed grocery list.
      We will describe the current season when you get in touch.
    `),
  },
  {
    question: "Is a CSA share the same as a microgreen tray?",
    answer: answer(`
      No. CSA shares are seasonal produce from the market farm.
      Microgreen trays are grown to order on the bench,
      cut the day you pick them up, and sold separately in the store.
      You can join the CSA, order trays, or both.
    `),
  },
];

export const WORM_FAQS: FaqItem[] = [
  {
    question: "Where can I buy composting worms for a worm farm?",
    answer: answer(`
      Buy live composting worms from Jord Haus Farms in Redmond.
      We pack European red wigglers on the farm
      and ship them in the United States.
      Order a 100-count starter herd or a 300-count pack on this page.
      We do not ship live worms to Canada yet.
    `),
  },
  {
    question: "Do you sell earthworms or red wigglers?",
    answer: answer(`
      We sell European red wigglers (Eisenia fetida),
      the composting worm used in worm farms and bins.
      They are not fishing nightcrawlers.
      People searching for earthworms for compost usually want red wigglers.
      Nightcrawlers live deeper in soil
      and do not thrive in a bin the same way.
    `),
  },
  {
    question: "How many composting worms do I need to start a bin?",
    answer: answer(`
      A 100-count herd starts a household bin or a small bed.
      A 300-count pack stocks a larger worm bin
      and begins making vermicast sooner.
      If you are filling a continuous-flow bed, tell us the size
      and we will help you pick a count.
    `),
  },
  {
    question: "Do composting worms ship live in the US?",
    answer: answer(`
      Yes. US shipping is $6 on the order.
      We ship live red wigglers in bedding from the Redmond farm,
      not dry in the mail.
      We do not ship live worms to Canada yet.
    `),
  },
  {
    question: "When do you hold a worm shipment for heat or freeze?",
    answer: answer(`
      We hold a box through a hard freeze or a heat wave
      rather than send worms into weather that would cook or freeze them.
      If your forecast is extreme, we wait for a safer stretch and then ship.
    `),
  },
];

export const CFT_FAQS: FaqItem[] = [
  {
    question: "What is a continuous flow-through worm bin?",
    answer: answer(`
      A continuous flow-through (CFT) vermicomposting bin
      is one long bed on a frame.
      You feed the top and harvest finished castings from the bottom.
      The worms stay in the fresh material up top,
      so you do not dump trays or pick worms out of finished compost.
    `),
  },
  {
    question: "How do you harvest a continuous flow-through worm bin?",
    answer: answer(`
      When the bottom is dark and crumbly, pull castings from the low end.
      Add bedding or scraps on the surface when it needs food.
      Harvest the bottom, add to the top, and leave the herd where it is.
    `),
  },
  {
    question: "Do you ship continuous flow-through worm bins?",
    answer: answer(`
      Kits ship in the United States.
      They are built at the Redmond farm.
      Tell us the length you want and we will talk it through.
      We are not shipping kits to Canada yet.
    `),
  },
  {
    question: "How is a CFT bin different from stacked trays?",
    answer: answer(`
      Stacked trays mean sorting, dumping, and starting over.
      Worms get mixed into the finished compost.
      A continuous-flow bin skips that stack.
      One bed stays in production instead of a pile of boxes.
    `),
  },
  {
    question: "How do I order a continuous-flow bed?",
    answer: answer(`
      Use the questions chat on this page or the contact form.
      Share the length you want.
      We confirm size, shipping, and price before you buy.
      Kits are not in the cart; they are built to the length you need.
    `),
  },
];

export const MICROGREEN_FAQS: FaqItem[] = [
  {
    question: "Do you ship microgreen trays?",
    answer: answer(`
      If you prefer to harvest fresh with live trays
      and your restaurant has the room to store them,
      we can pickup the trays after they are finshed.
      Otherwise, microgreen trays are harvested and delivered the same day.
    `),
  },
  {
    question: "How long do microgreens take to grow?",
    answer: answer(`
      We sow after you order.
      Radish is ready in about 8 days.
      Arugula, mustard, and salad mix take about 10.
      Wasabi takes about 12, and cilantro about 21.
    `),
  },
  {
    question: "How much is a microgreen tray?",
    answer: answer(`
      Full trays are $29, grown to order.
      Varieties are radish, arugula, mustard, salad mix, wasabi, and cilantro.
    `),
  },
  {
    question: "Why buy microgreens in winter?",
    answer: answer(`
      From late fall through early spring,
      local lettuce and herbs slow down or come from far away.
      A tray sown on the bench in Redmond is still local
      and still fresh when the garden is quiet.
    `),
  },
  {
    question: "How do I order microgreens?",
    answer: answer(`
      Add trays to the cart on this page and check out.
      Pickup is at the farm, 15410 NE 124th St, Redmond, during open hours:
      Monday to Friday, 10:30 AM to 2 PM.
    `),
  },
];

export const RESTAURANT_FAQS: FaqItem[] = [
  {
    question: "What is the restaurant partnership at Jord Haus Farms?",
    answer: answer(`
      It is a farm-to-table partnership between our Redmond farm
      and your kitchen.
      We grow seasonal produce, herbs, and microgreens
      and deliver them fresh to your restaurant.
      Use the contact form to start a conversation.
    `),
  },
  {
    question: "What can a restaurant get from the farm?",
    answer: answer(`
      Seasonal vegetables, culinary herbs, and microgreens grown in living soil
      on the farm.
      The upcoming season's planting menu is on our CSA page,
      so you can see what is being planted before it is ready.
    `),
  },
  {
    question: "How does delivery to my restaurant work?",
    answer: answer(`
      We deliver local fresh produce to the restaurant
      so it arrives close to harvest.
      We confirm delivery days and your service area with each kitchen
      when you get in touch.
    `),
  },
  {
    question: "Do you publish prices for restaurants?",
    answer: answer(`
      No. Pricing depends on what your kitchen needs and what is in season.
      Tell us what you cook and how often you order,
      and we will talk through what makes sense.
    `),
  },
  {
    question: "How do I become a restaurant partner?",
    answer: answer(`
      Send a message through the contact form or call the farm.
      Share your restaurant name, what you would like to cook with,
      and when you would like to start.
      We will follow up to plan the first deliveries.
    `),
  },
  {
    question: "Can restaurants order microgreens?",
    answer: answer(`
      Yes. We grow microgreens to order on the farm bench
      and cut them when they are ready.
      Ask about microgreens for your kitchen when you get in touch,
      and we will confirm varieties and timing.
    `),
  },
];
