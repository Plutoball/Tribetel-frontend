
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SearchFilterPage from "./pages/search-filter-page/SearchFilterPage";
import HotelListingsPage from "./pages/hotel-listings-page/HotelListingsPage";

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Home — go to <a href="/search-results">search results</a></div>} />
        <Route path="/search-results" element={<SearchFilterPage />} />
        <Route path="/hotel-listings" element={<HotelListingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
