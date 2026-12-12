import { useContext } from "react"
import Header from "../../components/Navbar/Navbar"

import { AppContext } from "../../App"
import LOgging from "../../components/login/Loginpggg"

function Login(){
    const{isLogin} = useContext(AppContext)

    return(
        <div>
            
            <Header/>

            {
                isLogin? <h6>شما وارد شدید</h6>: <LOgging/>
            }
  
        </div>

    )
}
export default Login