import type { Meal } from "../types";

type Props = {
  meal: Meal;
  selected: string[];
};

export default function RecipeCard({ meal, selected }: Props) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      {meal.image && (
        <img
          src={meal.image}
          alt={meal.name}
          className="h-40 w-full object-cover"
        />
      )}

      <div className="p-4">
        <h3 className="mb-3 font-semibold">{meal.name}</h3>

        <div className="flex flex-wrap gap-2 text-sm">
          {meal.ingredients.map((ingredient) => {
            const hasIngredient = selected.includes(ingredient);

            return (
              <span
                key={ingredient}
                className={`rounded-full px-3 py-1 ${
                  hasIngredient
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {ingredient}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
