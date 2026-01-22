import { useState, useEffect } from "react";
import { Ingredient } from "./data/ingredient";
import recipe from "./data/recipe.json";
import { filterRecipes } from "./utils/filterRecipes";

import IngredientGrid from "./components/IngredientGrid";
import RecipeGrid from "./components/RecipeGrid";

import type { Meal } from "./types";

function App() {
  const [recipes, setRecipes] = useState<Meal[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleIngredient = (ingredient: string) => {
    setSelected((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient],
    );
  };

  useEffect(() => {
    setRecipes(filterRecipes(recipe, selected));
  }, [selected]);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-3xl font-bold">🥘 AnoUlam?</h1>

        <IngredientGrid
          categories={Ingredient}
          selected={selected}
          onToggle={toggleIngredient}
        />

        <RecipeGrid recipes={recipes} selectedCount={selected.length} />
      </div>
    </div>
  );
}

export default App;
