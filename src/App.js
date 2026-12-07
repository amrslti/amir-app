
import Home from"./pages/home/Home";
import{ Route , Routes} from "react-router-dom";
import Aboutus from "./pages/home/aboutus/Aboutus";
import Articlepg from "./pages/articlepage/Articlepg";



function App() {
  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Home/>}/>
        <Route path = "/about" element = {<Aboutus/>}/>
        <Route path = "/articlepg/:id" element = {<Articlepg />} />
      </Routes>
      
    </div>
  );
}







export default App;
