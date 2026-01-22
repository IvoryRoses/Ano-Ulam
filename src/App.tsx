import { useState, useEffect } from "react";
import { INGREDIENTS } from "./data/ingredient";
import recipe from "./data/recipe.json";

export type Meal = {
  id: number;
  name: string;
  ingredients: string[];
  image: string;
};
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
    if (selected.length === 0) {
      setRecipes([]);
      return;
    }

    const filtered = recipe.filter((recipe) =>
      selected.every((sel) => recipe.ingredients.includes(sel.toLowerCase())),
    );

    setRecipes(filtered);
  }, [selected]);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-3xl font-bold">🥘 AnoUlam?</h1>
        {INGREDIENTS.map((category) => (
          <div key={category.title} className="mb-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-700">
              {category.title}
            </h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {category.items.map((ingredient) => (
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
                  <span className="capitalize">{ingredient}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {recipes.map((meal) => (
            <div
              key={meal.id}
              className="overflow-hidden rounded-xl bg-white shadow"
            >
              {meal.image && (
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="h-40 w-full object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="mb-2 font-semibold">{meal.name}</h3>
                <p className="text-sm text-gray-600">
                  Ingredients: {meal.ingredients.join(", ")}
                </p>
              </div>
            </div>
          ))}

          {recipes.length === 0 && selected.length > 0 && (
            <p className="col-span-full text-center text-gray-500">
              Walang nahanap na ulam 😢
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
