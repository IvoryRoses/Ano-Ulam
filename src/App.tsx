import { useState } from "react";
import type { Meal } from "./types";
import { INGREDIENTS } from "./data/ingredient";

const FILTER_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?i=";
const LOOKUP_URL = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=";

function App() {
  const [selected, setSelected] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);

  const extractIngredients = (meal: any): string[] => {
    const ingredients: string[] = [];

    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      if (ing) ingredients.push(ing.toLowerCase());
    }

    return ingredients;
  };

  const toggleIngredient = (ingredient: string) => {
    setSelected((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient],
    );
  };

  const fetchRecipes = async () => {
    if (selected.length === 0) return;

    setLoading(true);

    try {
      // 1. Fetch meals PER INGREDIENT (filter endpoint)
      const responses = await Promise.all(
        selected.map((i) =>
          fetch(`${FILTER_URL}${i}`).then((res) => res.json()),
        ),
      );

      const baseMeals = Array.from(
        new Map(
          responses.flatMap((r) => r.meals ?? []).map((m) => [m.idMeal, m]),
        ).values(),
      );

      // 2. Fetch FULL DETAILS per meal
      const detailedMeals = await Promise.all(
        baseMeals.map((m) =>
          fetch(`${LOOKUP_URL}${m.idMeal}`)
            .then((res) => res.json())
            .then((d) => d.meals[0]),
        ),
      );

      // 3. AND filtering
      const filtered = detailedMeals.filter((meal) => {
        const mealIngredients = extractIngredients(meal);
        return selected.every((sel) =>
          mealIngredients.includes(sel.toLowerCase()),
        );
      });

      setRecipes(filtered);
    } catch (err) {
      console.error(err);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-3xl font-bold">
          🥗 Pick Your Ingredients
        </h1>

        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {INGREDIENTS.map((ingredient) => (
            <label
              key={ingredient}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 ${
                selected.includes(ingredient)
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "bg-white hover:bg-gray-50"
              }`}
            >
              <input
                type="checkbox"
                checked={selected.includes(ingredient)}
                onChange={() => toggleIngredient(ingredient)}
                className="hidden"
              />
              <span>{ingredient}</span>
            </label>
          ))}
        </div>

        <button
          onClick={fetchRecipes}
          className="mx-auto block rounded-xl bg-green-600 px-8 py-3 text-white transition hover:bg-green-700"
        >
          Find Recipes
        </button>

        {loading && (
          <p className="mt-6 text-center text-gray-500">Finding recipes...</p>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {recipes.map((meal) => (
            <div
              key={meal.idMeal}
              className="overflow-hidden rounded-xl bg-white shadow"
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="mb-2 font-semibold">{meal.strMeal}</h3>
                <p className="text-sm text-gray-600">
                  Ingredients: {extractIngredients(meal).join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
