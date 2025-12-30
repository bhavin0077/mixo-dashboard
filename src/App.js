import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CampaignList from "./pages/CampaignList";
import CampaignDetails from "./pages/CampaignDetails";
import AppNavbar from "./components/AppNavbar";

export default function App() {
  return (
    <BrowserRouter>
      <AppNavbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/campaigns" element={<CampaignList />} />
          <Route path="/campaigns/:id" element={<CampaignDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
