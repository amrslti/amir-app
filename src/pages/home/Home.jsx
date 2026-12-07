import { useEffect, useState } from "react";
import Article from "../../components/article/Article";
import Header from "../../components/Navbar/Navbar";
import styled from "./home.module.css"
import axios from "axios";
import Footer from "../../components/Footer/Footer";
import {Link} from "react-router-dom"

function Home() {
    const [listha, setListha] = useState([]);

    useEffect(() => {

        axios
            .get("http://localhost:8000/articles")
            .then((result) => {
                setListha(result.data)

            })



    }, [])

    return (

        <div className={styled.homeWrapper} >

            <Header />
            <div className="container">
                <h2>
                    مقالات جدید
                </h2>
                <div className={styled.articleSpace}>
                    {
                        listha.map(articlee => (
                            <Link to={`/articlepg/${articlee.id}`} >
                              <Article info={articlee} />
                            
                            </Link>
                        ))


                    }
           



                </div>


            </div>
            <Footer/>


        </div>

    )
}
export default Home