export type Ingredient = {
  title: string;
  items: string[];
};

export const Ingredient: Ingredient[] = [
  {
    title: "Meat",
    items: ["chicken", "pork", "beef"],
  },
  {
    title: "Vegetables",
    items: [
      "onion",
      "garlic",
      "tomato",
      "potato",
      "carrot",
      "cabbage",
      "corn",
      "ginger",
      "papaya",
    ],
  },
  {
    title: "Seasoning",
    items: ["salt", "pepper", "soy sauce", "vinegar", "fish sauce", "msg"],
  },
  {
    title: "Grains",
    items: ["rice"],
  },
  {
    title: "Others",
    items: ["egg", "cheese"],
  },
];
