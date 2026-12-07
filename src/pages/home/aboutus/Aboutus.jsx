import { useState } from "react"
import Footer from "../../../components/Footer/Footer"
import Header from "../../../components/Navbar/Navbar"
import styles from "./about.module.css"
function Aboutus(){
    const [counter , setCounter] = useState(0)
    const increasee = ()=>{
        setCounter(counter+1)

    }
    const decreasee = ()=>{
        setCounter(counter-1)
    }



    return(
        <div className={styles.title}>
            <Header />
            <div className="container">
                <h2> درباره ما</h2>
                <button onClick={increasee}>increase</button>
                <span>{counter}</span>
                <button onClick={decreasee}>decrease</button>
              
            </div>
            <Footer/>
        </div>
    )
}
export default Aboutus