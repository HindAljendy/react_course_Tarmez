import Header from "../ChallengeComponent/Header/Header"
import Post from "../ChallengeComponent/Post/Post"
import TagButton from "../ChallengeComponent/TagButton/TagButton"
import Img1 from '../../assets/photo.webp';
import Img2 from '../../assets/girl.jpg';

const RenderingListChallenge = () => {
    /* Array For Posts Data */
    /* it is true that an element in a posts array can not have the number property,
        but that depends on the data design you want to deal with. 
    */
    const posts = [
        { id: 1, number: "20", name: "Tarmez Accademy", text: "learn all web languages" },
        { id: 2, name: "Hello World", text: "This is  Hello World body" },
        { id: 3, name: "Post 3", text: "This is  Post 3 body" },
    ]

    /* Array For TagButtons  Data */
    const btns = [
        {
            id: 1,
            title: "New",
            child: (
                <div>
                    <span>😀😀😀</span>
                </div>
            )
        },
        {
            id: 2,
            title: "Most Read",
            child: (
                <div>
                    <img style={{ width: "100px", marginTop: "8px" }} src={Img1} alt="img1" />
                </div>
            )
        },
        {
            id: 3,
            title: "Featured Posts",
            child: (
                <div>
                    <p>⚡️⚡️⚡️</p>
                    <img style={{ height: "100px", marginTop: "8px" }} src={Img2} alt="img2" />
                </div>
            )
        },
    ]

    return (
        <div className='layout'>
            <Header />
            <main>
                <div className='container'>
                    {/* mapping Components : */}
                    <div className='all_Posts'>
                        {
                            posts.map((post) => {
                                return (
                                    <Post
                                        key={post.id}
                                        number={post.number}
                                        postName={post.name}
                                        text={post.text}
                                    />
                                )
                            })
                        }
                    </div>

                    <div className="all_btns">
                    {/* mapping Components : */}
                        {
                            btns.map((btn) => {
                                return (
                                    <TagButton
                                        key={btn.id}
                                        title={btn.title}
                                    >
                                        {btn.child}
                                    </TagButton>
                                )
                            })
                        }
                    </div>
                </div>
            </main>
        </div>
    )
}

export default RenderingListChallenge