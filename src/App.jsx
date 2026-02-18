import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Home";
import About from "./pages/About";
import FacultyPortal from "./pages/FacultyPortal";
import StudentPortal from "./pages/StudentPortal";
import Research from "./pages/Research";
import Placements from "./pages/Placements";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/faculty" element={<FacultyPortal />} />
        <Route path="/Student" element={<StudentPortal />} />
        <Route path="/research" element={<Research />} />
        <Route path="/Placements" element={<Placements />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;