import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home";
import { CitizenForm } from "../pages/CitizenForm";
import { CitizenList } from "../pages/CitizenList";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<CitizenForm />} />
        <Route path="/list" element={<CitizenList />} />
      </Routes>
    </BrowserRouter>
  );
}
