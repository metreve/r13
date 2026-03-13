// App.jsx
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./organisms/Header";
import Planets from "./pages/Planets";
import Data from "../src/data.json";

function App() {
  return (
    <BrowserRouter>
      <div className="container h-full w-full">
        <Header />
        <Routes>
          <Route path="/" element={<Planets Datastore={Data} />} />
          <Route path="/:planet" element={<Planets Datastore={Data} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
