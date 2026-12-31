import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import GuessSong from "./pages/GuessSong";
import Round from "./pages/Round"
import Navbar from "./components/navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/guess/:category/:teams" element={<GuessSong />} />

        <Route path="/guess/:category/:teams/:songNumberCarry" element={<GuessSong />} />

        <Route
          path="/guess/:category/:teams/:songNumber/round/:roundNumber"
          element={<Round />}
        />
      </Routes>
    </BrowserRouter>
  );
}
