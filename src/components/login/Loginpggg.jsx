import { useContext } from "react"
import stylesss from "../../components/login/loging.module.css"
import { AppContext } from "../../App"
function LOgging(){
    const{setIsLogin}= useContext(AppContext)

    return (
        <div>
            <div className={stylesss.aval}>
                <h5>
                    Login
                </h5>
                <div className={stylesss.username}>
                    <label className={stylesss.label} >Username</label>
                    <input type="Username" placeholder="example@mail.com" className={stylesss.input} />


                </div>
                <div className={stylesss.username}>
                    <label className={stylesss.label} >Password</label>
                    <input type="password" placeholder="Password" className={stylesss.input} />


                </div>
                <button onClick={() => setIsLogin(true)} className={stylesss.btn}>
                    Submit
                </button>

            </div>
        </div>

    )
}
export default LOgging