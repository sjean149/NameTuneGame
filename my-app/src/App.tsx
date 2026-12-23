import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import GuessSong from "./pages/GuessSong";
import Round from "./pages/Round"
import TeamCard from "./components/teamCard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/guess/:category/:teams" element={<GuessSong />} />

        <Route path="/guess/:category/:teams/round" element={<Round />} />
        
      </Routes>
    </BrowserRouter>
  );
}
