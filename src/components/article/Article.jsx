import styled from "./Article.module.css"
import axx from "./../../assets/images/image.avif"




function Article(props) {
    return (

        <div className={styled.articleWrapper}>
            <img src={axx} />
            <ul>
                <li> { props.info.title}</li>
                <li> {props.info.motorV}</li>
                <li>{props.info.karkard}</li>
            </ul>



        </div>

    )
}
export default Article