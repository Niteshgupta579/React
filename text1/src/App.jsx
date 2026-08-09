import Img from './assets/srt6.webp'
import "./App.css"
function App(){
  const style={
        heading:{
          color: "blue",
          fontSize :"24px",
          padding :"10px"
        },
        paragraph:{
          color:"gray"
        }
  }
  return( 
    <> <img src="image.jpg" width={500} height={500} alt="" /> {/*task1*/}
    <img src={Img} width={500} height={500} alt="" /> {/*task2*/}
    <h1 style={{background:"red",color:"whitesmoke",textAlign:"center"}}>Name: Nitesh Gupta</h1>
    <h1 style={style.heading}>Hello React!</h1>
    <p style={style.paragraph}>this is internal css used in react .js!</p>
     <div className="heading">
      <h1 className='head'>This is External css used</h1>
      <p className="paragraph">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus autem pariatur aut maiores ad, cumque nam, minima, soluta quam dolore vel libero. Quibusdam sit labore deleniti nemo odit sed enim.</p>
      </div>
    </>
  )
}
export default App;