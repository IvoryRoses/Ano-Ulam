import type { Meal } from "../types";

type Props = {
  meal: Meal;
  selected: string[];
};

export default function RecipeCard({ meal, selected }: Props) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow">
      {meal.image && (
        <img
          src={meal.image}
          alt={meal.title}
          className="h-40 w-full object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 font-semibold">{meal.title}</h3>

        {meal.time && (
          <p className="mb-3 text-xs text-gray-500">⏱ {meal.time}</p>
        )}

        <div className="mb-4 flex flex-wrap gap-2 text-sm">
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
        {meal.ytlink && (
          <div className="group relative mt-1 w-full">
            <a
              href={meal.ytlink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-lg bg-red-600 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-red-700"
            >
              Watch on YouTube
            </a>
            <div
              className="absolute left-1/2 z-20 mb-2 hidden h-36 w-48 max-w-sm -translate-x-1/2 overflow-hidden rounded-lg border bg-white shadow-lg group-hover:block"
              style={{ bottom: "calc(100% + 0.5rem)" }}
            >
              <img
                src={`https://img.youtube.com/vi/${meal.ytlink.split("v=")[1]}/hqdefault.jpg`}
                alt="YouTube thumbnail"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
