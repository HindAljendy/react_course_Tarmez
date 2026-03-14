import './PostStyle.css'

const Post = ({ number , postName, text }) => {
    return (
        <div className="Post">
            <h2>{number}</h2>
            <h3>{postName}</h3>
            <h6>{text}</h6>
        </div>
    )
}

export default Post