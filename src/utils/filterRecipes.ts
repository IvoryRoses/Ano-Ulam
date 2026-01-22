import type { Meal } from "../types";

export function filterRecipes(recipes: Meal[], selected: string[]): Meal[] {
  if (selected.length === 0) return [];

  return recipes.filter((recipe) =>
    selected.every((sel) => recipe.ingredients.includes(sel.toLowerCase())),
  );
}
