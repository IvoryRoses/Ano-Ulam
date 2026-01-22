import type { Ingredient } from "../data/ingredient";

type Props = {
  categories: Ingredient[];
  selected: string[];
  onToggle: (ingredient: string) => void;
};

export default function IngredientGrid({
  categories,
  selected,
  onToggle,
}: Props) {
  return (
    <>
      {categories.map((category) => (
        <div key={category.title} className="mb-4 sm:mb-6">
          <h2 className="mb-3 text-lg font-semibold text-gray-700">
            {category.title}
          </h2>

          <div className="grid grid-cols-4 gap-2 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
            {category.items.map((ingredient) => (
              <label
                key={ingredient}
                className={`flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1.5 text-sm sm:gap-2 sm:rounded-lg sm:px-3 sm:py-2 sm:text-base ${
                  selected.includes(ingredient)
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(ingredient)}
                  onChange={() => onToggle(ingredient)}
                  className="hidden"
                />
                <span className="capitalize">{ingredient}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
