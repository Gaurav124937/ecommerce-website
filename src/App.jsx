import { Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* shortcut for path='/' is index */}
      {/*<Route path="/" element={<HomePage />}></Route>*/}
      <Route index element={<HomePage />} />
    </Routes>
  );
}

export default App;
