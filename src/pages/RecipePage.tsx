import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import RecipeGrid from "../components/RecipeGrid";
import { filterRecipes } from "../utils/filterRecipes";
import recipe from "../data/recipe.json";
import type { Meal } from "../types";

export default function RecipePage() {
  const [recipes, setRecipes] = useState<Meal[]>([]);
  const [searchParams] = useSearchParams();

  const selected = useMemo(
    () => searchParams.get("selected")?.split(",") || [],
    [searchParams],
  );

  useEffect(() => {
    setRecipes(filterRecipes(recipe, selected));
  }, [selected]);

  return (
    <div className="px-4 py-10">
      <button onClick={() => window.history.back()}>Back</button>
      <RecipeGrid recipes={recipes} selected={selected} />
    </div>
  );
}
