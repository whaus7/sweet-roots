export type SeasonCrop = {
  name: string;
  /** What the crop is, for the card subtitle. */
  type: string;
  /** Johnny's Selected Seeds item ID. */
  itemId: string;
  /** Johnny's labels this seed organic. Not a claim about the farm. */
  organicSeed?: boolean;
  /** Direct product URL once confirmed. Falls back to a Johnny's search by item ID. */
  url?: string;
};

export type SeasonGroup = {
  id: string;
  title: string;
  blurb: string;
  crops: SeasonCrop[];
};

export const SEASON_LABEL = "Upcoming season";

export const JOHNNYS_HOME = "https://www.johnnyseeds.com/";

export function johnnysUrl(crop: SeasonCrop) {
  return (
    crop.url ??
    `https://www.johnnyseeds.com/search?q=${encodeURIComponent(crop.itemId)}`
  );
}

export const SEASON_GROUPS: SeasonGroup[] = [
  {
    id: "greens-roots",
    title: "Greens and roots",
    blurb: "Cool-season crops for tender leaves and sweet roots.",
    crops: [
      { name: "Tarsier", type: "(F1) Spinach", itemId: "4958.54" },
      { name: "Hakurei", type: "(F1) Turnip", itemId: "706.11" },
      { name: "Stella Rosa", type: "Radicchio", itemId: "4973.51" },
      { name: "Bolero", type: "(F1) Carrot", itemId: "216.54" },
      { name: "Evening Star", type: "(F1) Carrot", itemId: "5916.11" },
      { name: "Spring Tower", type: "Specialty green", itemId: "3887.11" },
    ],
  },
  {
    id: "fruiting",
    title: "Tomatoes, eggplant, and okra",
    blurb: "Warm-season fruiting crops for the summer share.",
    crops: [
      { name: "Mochi", type: "(F1) Tomato", itemId: "4750.11" },
      {
        name: "Kardinata",
        type: "(F1) Tomato",
        itemId: "5578G.11",
        organicSeed: true,
      },
      { name: "Orient Express", type: "(F1) Eggplant", itemId: "354.11" },
      { name: "Thanos", type: "(F1) Eggplant", itemId: "5131.11" },
      {
        name: "Gaudi",
        type: "(F1) Eggplant",
        itemId: "4657G.11",
        organicSeed: true,
      },
      { name: "Jambalaya 2.0", type: "(F1) Okra", itemId: "5132.11" },
    ],
  },
  {
    id: "herbs",
    title: "Herbs",
    blurb: "Culinary and tea herbs for kitchens and the weekly share.",
    crops: [
      { name: "Primed Rosemary", type: "Herb", itemId: "932E.11" },
      {
        name: "German Winter",
        type: "Thyme",
        itemId: "940G.11",
        organicSeed: true,
      },
      {
        name: "Greek Oregano",
        type: "Oregano",
        itemId: "930G.11",
        organicSeed: true,
      },
      { name: "Hyssop", type: "Herb", itemId: "896.11" },
      { name: "Common Chamomile", type: "Herb", itemId: "914.11" },
      { name: "Lemon Balm", type: "Herb", itemId: "766.11" },
    ],
  },
];

export const SEASON_CROP_COUNT = SEASON_GROUPS.reduce(
  (sum, group) => sum + group.crops.length,
  0,
);
