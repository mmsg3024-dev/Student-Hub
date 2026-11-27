import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import ResourcePage from "./pages/ResourcePage";
import CyberSecurityRoadmap from "./pages/CyberSecurityRoadmap";
import AIEngineeringRoadmap from "./pages/AIEngineeringRoadmap";
import CloudComputingRoadmap from "./pages/CloudComputingRoadmap";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/resources/:topic"
          element={<ResourcePage />}
        />

        <Route
          path="/cybersecurity"
          element={<CyberSecurityRoadmap />}
        />

        <Route
          path="/ai-engineering"
          element={<AIEngineeringRoadmap />}
        />
        
        <Route
          path="/cloud-computing"
          element={<CloudComputingRoadmap />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;