import type { Meal } from "../types";
import RecipeCard from "./RecipeCard";

type Props = {
  recipes: Meal[];
  selected: string[];
};

export default function RecipeGrid({ recipes, selected }: Props) {
  if (recipes.length === 0 && selected.length > 0) {
    return (
      <p className="col-span-full mt-10 text-center text-gray-500">
        Walang nahanap na ulam 😢
      </p>
    );
  }

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
      {recipes.map((meal) => (
        <RecipeCard key={meal.id} meal={meal} selected={selected} />
      ))}
    </div>
  );
}
