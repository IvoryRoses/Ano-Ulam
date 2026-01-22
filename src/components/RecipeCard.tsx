import type { Meal } from "../types";

type Props = {
  meal: Meal;
};

export default function RecipeCard({ meal }: Props) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      {meal.image && (
        <img
          src={meal.image}
          alt={meal.name}
          className="h-32 w-full object-cover sm:h-40"
        />
      )}

      <div className="p-4">
        <h3 className="mb-2 text-sm font-semibold sm:text-base">{meal.name}</h3>

        <p className="text-xs text-gray-600 sm:text-sm">
          Ingredients: {meal.ingredients.join(", ")}
        </p>
      </div>
    </div>
  );
}
