import { useContext } from "react";
import amircss from "./Navbar.module.css";
import { Link } from "react-router-dom"
import { AppContext } from "../../App";


function Header() {
  const{isLogin}=useContext(AppContext)
  return (
    
    


    <div className={amircss.HeaderWrapper}>
      <div className="container" >
        <div className={amircss.HeadHead}>
          
        <div className={amircss.Header}>
          <h1>
            <Link to="/">amirali </Link>
          </h1>
          <ul>
            <li> 
              <Link to="/">لیست مقالات </Link>
            </li>
            <li>
              <Link>مقاله جدید </Link>
            </li>
            <li>
              <Link to="/about">درباره </Link>
            </li>

          </ul>
          

        </div>
        <div>{isLogin?<span>amirali salooti</span>:<Link to="/login" className={amircss.Linkk} >ورود/ثبت نام</Link>}
          

        </div>


        </div>

        



      </div>









    </div>

  )
}
export default Header
