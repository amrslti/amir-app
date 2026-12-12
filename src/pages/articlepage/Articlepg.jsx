import Header from "../../components/Navbar/Navbar"
import style from "./articlepg.module.css"
import axx from "./../../assets/images/image.avif"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios";
import { AppContext } from "../../App"
import { useContext } from "react"
import LOgging from "../../components/login/Loginpggg"

function Articlepg() {
    const [article, setArticle] = useState({})

    const params = useParams()
    useEffect(() => {
        axios.get(`http://localhost:8000/articles/${params.id}`)
            .then(result => {
                setArticle(result.data);

            })
    }, [])
    const { isLogin } = useContext(AppContext)



    return (
        <div >
            <Header />

            {
                isLogin ?     <div className="container">
                        <div className={style.Articlepg}>
                            <h1>
                                {article.title}
                                {article.karkard}
                            </h1>
                            \
                            <img src={axx} />
                            <p>
                                دوج چلنجر یکی از مدل‌های محبوب خودروهای کمپانی داج است که از دههٔ ۱۹۷۰ تاکنون محبوبیت زیادی داشته‌است. دوج چلنجر نام سه مدل متفاوت شرکت دوج (زیر مجموعه کرایسلر) است؛ که نسل اول آن از ۱۹۷۰ تا ۱۹۷۴، نسل دوم از ۱۹۷۸ تا ۱۹۸۳ و نسل سوم از ۲۰۰۸ تا ۲۰۲۳ تولید شده‌اند. از نمونه‌های دوج چلنجر می‌توان مدل‌های چلنجر اس‌ایکس‌تی (SXT)، چلنجر آرتی (R/T)، اسکت پک (Scat Pack )هلکت (Hellcat) و دیمن (Demon) را نام برد.


                            </p>
                        </div>
                    </div>
                    
                     :<LOgging /> 
               
            }

            
        </div>

    )
}
export default Articlepg