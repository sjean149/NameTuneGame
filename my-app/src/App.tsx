import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import GuessSong from "./pages/GuessSong";
import Round from "./pages/Round"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/guess" element={<GuessSong />} />
        <Route path="/guess/:category" element={<GuessSong />} />
        <Route path="round" element={<Round  />} />
        
      </Routes>
    </BrowserRouter>
  );
}
