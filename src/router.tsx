import { BrowserRouter, Routes, Route } from "react-router-dom";
import IngredientPage from "./pages/IngredientPage";
import RecipePage from "./pages/RecipePage";

export default function router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IngredientPage />} />
        <Route path="/recipes" element={<RecipePage />} />
      </Routes>
    </BrowserRouter>
  );
}
