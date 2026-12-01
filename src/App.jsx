import './App.css'
import logo1 from './assets/IMG_8085.jpg';
import logo2 from './assets/IMG_8086.jpg';
import logo3 from './assets/IMG_8087.jpg';
function App() {
  return (
    <div>
      <nav class="first">
        <div class="time">
          <time datetime="2022-04-28T02:08:00">4/28/22,2:08 PM</time>
        </div>
        <div class="title">
          <h3>REACT APP</h3>
        </div>
      </nav>
      <nav class="second">
        <div class="name">
          <h2>React developer</h2>
        </div>
        <div class="links">
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Contact</a>
          <a href="">Gallery</a>
          <a href="">Page</a>
          <button>Join Class</button>
        </div>
      </nav>
      <main>
        <div class="one">
          <div class="first-one">
            <h1><b>Enriching And Fun Early Years <br></br> Matter Preschool Curriculum</b></h1>
            <hr></hr>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non eaque vero nisi obcaecati soluta quo
              dignissimos quia inventore omnis repellat veritatis ducimus itaque adipisci consectetur voluptatum
              commodi possimus iusto tempora, neque quisquam odit! Placeat?
            </p>
          </div>
          <div class="first-two">
            <img src={logo1} class="first-image" height="200px" width="300px" />
          </div>
        </div>
        <div class="two">
          <div class="second-one">
            <img src={logo2} class="second-image" height="200px" width="300px" />
          </div>
          <div class="second-two">
            <h1><b>Socio-emotional & Physical<br />Development</b></h1>
            <hr />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos consequuntur reprehenderit nobis ad
              facilis, perspiciatis, at provident pariatur, earum temporibus iure minima cum.</p>
          </div>
        </div>
        <div class="three">
          <div class="third-one">
            <h1><b>Milestone Tracking and<br />Regular Assesment</b></h1>
            <h />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil magni sit quia suscipit iure obcaecati
              magnam asperiores odit pariatur natus nulla corrupti, cum, laboriosam iste?</p>
          </div>
          <div class="third-two">
            <img src={logo3} class="third-image" height="200px" width="300px" />
          </div>
        </div>
      </main>
    </div>
  )
}
export default App
