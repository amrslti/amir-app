import amircss from "./Navbar.module.css";
import {Link} from "react-router-dom"


function Header() {
  return (
    <div className={amircss.HeaderWrapper}>
      <div className="container" >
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

      </div>

    </div>

  )
}
export default Header