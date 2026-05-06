import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GameProvider } from "./context/GameContext";
import Navbar from "./components/Navbar";
import OfflineBonusModal from "./components/OfflineBonusModal";
import Home from "./pages/Home";
import Mine from "./pages/Mine";
import Quests from "./pages/Quests";
import Earn from "./pages/Earn";
import Friends from "./pages/Friends";

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <div className="max-w-md mx-auto min-h-screen relative">
          <OfflineBonusModal />
          <Routes>
            <Route path="/"        element={<Home />} />
            <Route path="/mine"    element={<Mine />} />
            <Route path="/quests"  element={<Quests />} />
            <Route path="/earn"    element={<Earn />} />
            <Route path="/friends" element={<Friends />} />
          </Routes>
          <Navbar />
        </div>
      </BrowserRouter>
    </GameProvider>
  );
}
