import type { Meal } from "../types";
import RecipeCard from "./RecipeCard.tsx";

type Props = {
  recipes: Meal[];
  selectedCount: number;
};

export default function RecipeGrid({ recipes, selectedCount }: Props) {
  if (recipes.length === 0 && selectedCount > 0) {
    return (
      <p className="col-span-full mt-10 text-center text-gray-500">
        Walang nahanap na ulam 😢
      </p>
    );
  }

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
      {recipes.map((meal) => (
        <RecipeCard key={meal.id} meal={meal} />
      ))}
    </div>
  );
}
