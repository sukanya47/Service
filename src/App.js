import { useState } from "react";
import "./App.css";
import Header from "./Components/Header";
import { context } from "./context";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Help from "./Help";
import Home from "./Home";

function App() {
  const [theme, setTheme] = useState("color");

  return (
    <context.Provider value={{ theme, setTheme }}>
      <Router>
        <div className="App">
          <Header />  {/* ✅ Header is now inside Router */}
          <Routes>
            <Route path="/" element={<Home />} />   {/* default page */}
            <Route path="/Help" element={<Help />} />
            <Route path="/Home" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </context.Provider>
  );
}

export default App;
