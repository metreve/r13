// App.jsx
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  HashRouter,
} from "react-router-dom";
import Header from "./organisms/Header";
import Planets from "./pages/Planets";
import Data from "../src/data.json";

function App() {
  return (
    <HashRouter>
      <div className="container h-full w-full">
        <Header />
        <Routes>
          <Route path="/" element={<Planets Datastore={Data} />} />
          <Route path="/:planet" element={<Planets Datastore={Data} />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
