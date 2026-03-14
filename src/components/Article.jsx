
const ArticleAgain = (props) => {
    console.log("props are", props);

    return (
        <div
            style={{
                backgroundColor: "white",
                color: "black",
                boxShadow: "0px 10px 10px gray",
                margin: "10px",
                maxWidth: "300px",
                textAlign: "center"
            }}>
            <h1>{props.articleName}</h1>
            <p>{props.date}</p>
        </div>
    )
}


/* object destructuring */
// create default Value  => date="now"
const Article = ({ articleName, date="now", children }) => {

    // const articleName = props.articleName;  =>   object destructuring
    // const children = props.children

    return (
        <div
            style={{
                backgroundColor: "white",
                color: "black",
                boxShadow: "0px 10px 10px gray",
                margin: "10px",
                maxWidth: "300px",
                textAlign: "center"
            }}>
            <h1>{articleName}</h1>
            <h5>{date}</h5>
            <hr />

            {/*  props بشكل  jsx  code ارسال  */}
            <p>{children}</p>
        </div>
    )
}

export default Article
