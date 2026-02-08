import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./pages/home";
import Movie from "./pages/movie";
import WatchList from "./pages/watchList";

const App = () => {
  return (
    <BrowserRouter>
    <div className="flex flex-col min-h-screen p-5 md:p-10 lg:px-15 xl:px-20">
        <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="/watchList" element={<WatchList />} />
        </Routes>
      </main>

      <Footer />
    </div>
    </BrowserRouter>
  );
};

export default App;
