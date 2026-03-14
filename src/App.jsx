import './App.css'
import Article from './components/Article'
import Header from './components/ChallengeComponent/Header/Header'
import Post from './components/ChallengeComponent/Post/Post'
import TagButton from './components/ChallengeComponent/TagButton/TagButton'
import MyFirstComponent from './components/MyFirstComponent'
import Img1 from './assets/photo.webp';
import Img2 from './assets/girl.jpg';
import Card from './components/Card'
import RenderingListChallenge from './components/RenderingListChallenge/RenderingListChallenge'

//  variable scope : global في الملف 
const showState = true;

function App() {

  // Array contain data To use in Rendering List :
  const tasks = [
    { id: 1, title: "Donig HomeWork" },
    { id: 2, title: "Swimming" },
    { id: 3, title: "Travel" },
  ];


  const paragraphArticle = `
    Lorem ipsum dolor sit amet consectetur
    adipisicing elit. Quisquam molestias doloribus repellendus sapiente perferendis
    obcaecati corrupti modi 4
  `
  return (
    <>
      <MyFirstComponent />

      {/* Challenge :  Component  + Props Component */}
      <div className='layout'>
        <Header />
        <main>
          <div className='container'>
            <div className='all_Posts'>
              <Post number="20" postName="Tarmez Accademy" text="learn all web languages" />
              <Post postName="Hello World " text="This is  Hello World body" />
              <Post postName="Post 3" text="This is  Post 3 body" />
            </div>

            <div className="all_btns">
              <TagButton title="New">
                <div>
                  <span>😀😀😀</span>
                </div>
              </TagButton>

              <TagButton title="Most Read" >
                <div>
                  <img style={{ width: "100px", marginTop: "8px" }} src={Img1} alt="img1" />
                </div>
              </TagButton>

              <TagButton title="Featured Posts" >
                <div>
                  <p>⚡️⚡️⚡️</p>
                  <img style={{ height: "100px", marginTop: "8px" }} src={Img2} alt="img2" />
                </div>
              </TagButton>
            </div>
          </div>
        </main>
      </div>
      {/* EndOf Challenge Component : Component  + Props Component */}


      {/* props Components */}
      <Article articleName="Web" date="2-7-2025" />
      <Article articleName="english" date="3-8-2025" />

      {/*  props بشكل  jsx  code ارسال  */}
      <Article articleName="French" >
        <div style={{ backgroundColor: "red" }}>
          <p>{paragraphArticle}</p>
        </div>
      </Article>


      {/* Conditional Rendering */}
      {/* بناء على شرط  "TagButton" component  تحكم بعرض  او عدم عرض  */}
      <div>
        <ShowComponent />
      </div>

      {/*  send boolean Js Prop , بناء على شرط  "Card" component  تحكم بعرض  او عدم عرض  */}
      <div>
        <Card visible={true} />
      </div>

      {/* Rendering List => "Mapping Components : render list of components" */}
      <ul style={{ backgroundColor: "green", padding: "10px" }}>
        {
          tasks.map((task) => {
            return (
              <li key={task.id} style={{color:"white" , textAlign:"center"}}>{task.title}</li>
            )
          })
        }
      </ul>

      {/* Challenge : Rendering List Of components */}
      <RenderingListChallenge/>
      {/*EndOf Challenge : Rendering List Of components */}

    </>
  )
}

export default App

/* In normal componnent */
// IF => JS CODE   :    return   قبل ال 
function ShowComponent_1() {
  if (showState == true) {
    return (
      <TagButton title="new" />
    )
  }
  else {
    return null;
  }
}

// Ternary Operator => JSX CODE  :     return   داخل ال 
function ShowComponent() {
  return (
    <div>
      {showState == true ? (<TagButton title="new" />
      ) : (<div></div>)
      }
    </div>
  )
}

