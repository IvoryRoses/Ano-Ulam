import { useState, useRef } from "react";
import type { Ingredient } from "../data/ingredient";
import { useNavigate } from "react-router-dom";

type Props = {
  categories: Ingredient[];
  selected: string[];
  onToggle: (ingredient: string) => void;
  onRemove?: (ingredient: string) => void;
};

export default function IngredientGrid({
  categories,
  selected,
  onToggle,
  onRemove,
}: Props) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const navigate = useNavigate();

  const scrollRef = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    isDown.current = true;
    startX.current = e.pageX;
    scrollLeft.current = scrollRef.current!.scrollLeft;
  };

  const onMouseLeave = () => {
    isDown.current = false;
  };

  const onMouseUp = () => {
    isDown.current = false;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current) return;
    e.preventDefault();

    const x = e.pageX;
    const walk = (x - startX.current) * 1.5; // scroll speed
    scrollRef.current!.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <>
      <div className="sticky top-0 z-10 bg-white shadow-sm">
        <div
          className="scrollbar-hide mb-2 flex gap-2 overflow-x-auto py-2 active:cursor-grabbing"
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
        >
          <button
            onClick={() => setActiveCategory("All")}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium ${
              activeCategory === "All"
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(category.title)}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium ${
                activeCategory === category.title
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
        {selected.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {selected.map((ing) => (
              <div
                key={ing}
                className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800"
              >
                <span>{ing}</span>
                <button
                  onClick={() => (onRemove ? onRemove(ing) : onToggle(ing))}
                  className="rounded-full px-1 hover:bg-blue-200"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {categories
        .filter(
          (category) =>
            activeCategory === "All" || category.title === activeCategory,
        )
        .map((category) => (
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

      <button
        className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-6 py-3 text-white shadow-lg hover:bg-blue-700"
        onClick={() => navigate(`/recipes?selected=${selected.join(",")}`)}
      >
        Find Recipes
      </button>
    </>
  );
}
