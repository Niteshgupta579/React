 import IMG from './assets/react.svg';
function App(){
  return(<>
  <h1>hello world!</h1>
   <h2>Nitesh Gupta</h2>
   <h3>village:Sidhegaur</h3>
   <h4>  Mobile No:8953154828</h4>
   <h5>College:Bit</h5>
   <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error laborum odio nesciunt explicabo. Tenetur culpa magnam hic iste in suscipit veniam obcaecati quae. Aut soluta repudiandae, nesciunt, suscipit, impedit cumque unde quia alias tempore illo dolorem nihil cupiditate beatae numquam ex. Reprehenderit distinctio quo laboriosam exercitationem quos deserunt aliquid facilis!</p>
   <img src="/vite.svg" width={500} height={500} alt="" />
   <img src="/image.jpg" width={600} height={600} alt="" />
   <img src={IMG} alt="" width={400} height={400} />

   <form action="">
    <input type="text" placeholder="enter the your"  />
    <br />
    <br />
    <input type="number" placeholder="enter the number" />
    <br />
    <br />
    <button style={{background:"red",height:"50px",width:"100px"}}>submit</button>
   </form>
   
    </>)
}
export default App;