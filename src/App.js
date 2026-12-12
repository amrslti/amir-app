
import Home from "./pages/home/Home";
import { Route, Routes } from "react-router-dom";
import Aboutus from "./pages/home/aboutus/Aboutus";
import Articlepg from "./pages/articlepage/Articlepg";
import Login from "./pages/login/Login";
import { createContext, useState } from "react";

 export const AppContext = createContext(null)

function App() {
  const [isLogin, setIsLogin] = useState(false)
  return (
    <AppContext.Provider value={{isLogin , setIsLogin}}>
      <div>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/articlepg/:id" element={<Articlepg />} />
        </Routes>

      </div>

    </AppContext.Provider>

  );
}







export default App;
