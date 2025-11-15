import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import HabitDetails from "./pages/HabitDetails";
import NewHabit from "./pages/NewHabit";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/habit/:id" element={<HabitDetails />} />
        <Route path="/new" element={<NewHabit />} />
      </Routes>
    </BrowserRouter>
  );
}
