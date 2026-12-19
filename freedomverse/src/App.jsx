import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./components/pages/Home";
import Journey from "./components/pages/Journey";
import PersonProfile from "./components/pages/PersonProfile";
import MapPage from "./components/pages/MapPage";
import Stories from "./components/pages/Stories";
import Archive from "./components/pages/Archive";
import Tribute from "./components/pages/Tribute";
import Quiz from "./components/pages/Quiz";
import ScrollTop from "./components/ui/ScrollTop";

export default function App() {
  return (
    <BrowserRouter>
    <ScrollTop/>
      <div className="min-h-screen bg-ink text-paper">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/journey" element={<Journey />} />
             <Route path="/tribute" element={<Tribute />} />
            <Route path="/people/:id" element={<PersonProfile />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}