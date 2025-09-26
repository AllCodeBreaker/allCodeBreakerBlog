import "./post.css"

import Image from "./../assets/thumb.jpg"

const Post = ()=>{
    return( 
        <>
            <div className="post-container">
                <img className="post-image" alt="Error" src={Image} />
                <h3 className="post-heading">Heading</h3>
                <p className="post-desc">lorem ipsum etc...</p>
                <span className="post-tag">Networking</span>
            </div>
        </>
    )
}
export default Post;