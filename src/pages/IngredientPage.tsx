import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Ingredient } from "../data/ingredient";
import IngredientGrid from "../components/IngredientGrid";

export default function IngredientPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const selectedFromQuery = searchParams.get("selected")?.split(",") || [];
    setSelected(selectedFromQuery);
  }, [searchParams]);

  const toggleIngredient = (ingredient: string) => {
    setSelected((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient],
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-3xl font-bold">🥘 AnoUlam?</h1>

        <IngredientGrid
          categories={Ingredient}
          selected={selected}
          onToggle={toggleIngredient}
        />
      </div>
    </div>
  );
}
