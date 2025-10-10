import "./post.css"
import { CONTENTS } from "../content/Content";
import Image from "./../assets/thumb.jpg"

const Post = () => {
    return (
        <>
            {CONTENTS.map(content => {
                return (
                    <div className="post-container" key={content.id}> 
                        <img className="post-image" alt="Error" src={Image} />
                        <h3 className="post-heading">{content.title}</h3>
                        <p className="post-desc">{content.desc}</p>
                        <span className="post-tags">{content.tags.map((tag, idx)=>{
                            return(
                                <span className="post-tag" key={idx}>{tag}</span>
                            ) 
                        })}</span>
                    </div>
                )
            })}

        </>
    )
}
export default Post;