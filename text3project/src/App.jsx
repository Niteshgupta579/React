   import Swal from "sweetalert2";
   import Typewriter from 'typewriter-effect';
   import { FaHome } from "react-icons/fa";
   import { FaRegUser } from "react-icons/fa";
   import { MdOutlineMailOutline } from "react-icons/md";
   import { FaPhoneAlt } from "react-icons/fa";
   import { FaArrowCircleDown } from "react-icons/fa";
   import { FaFacebook } from "react-icons/fa";
   import { FaInstagram } from "react-icons/fa";
   import { FaXTwitter } from "react-icons/fa6";

   const App=()=>{
   const demo=()=>{
    Swal.fire({
  title: "Good job!",
  text: "Data saved sucessfully!",
  icon: "success"
});
   }
   const text=()=>{
    Swal.fire({ title: "Failed the work!",
  text: "Something went wrong!",
  icon: "error"

    })
   }
   const text1=()=>{
    Swal.fire({ title: "Information!",
  text: "this an information!",
  icon: "info"

    })
   }
   const text2=()=>{
    Swal.fire({ title: "Information!",
  text: "Please check your input!",
  icon: "warning"

    })
   }
    const text3=()=>{
    Swal.fire({ title: "Information!",
  text: "Are you sure you want to continue!",
  icon: "question"

    })
   }

 return(
  <>
 <Typewriter
  options={{
    strings: ["<h1>Welcome to React<h1/>"],
    autoStart: true,
    loop: true,
  }}/>
  <Typewriter
  options={{
    strings: ["<h1>Name: Nitesh Gupta<h1/>"],
    autoStart: true,
    loop: true,
  }}
/>
 <Typewriter
  options={{
    strings: ["<h1 style={{lineHe}}>Hello, student! <h1/> <br/><h1>learning React is fun!<h1/>"],
    autoStart: true,
     delay:120,
    loop: true,
  }}
/><FaHome  size={20}/>
<FaRegUser size={20} />
<MdOutlineMailOutline  size={20}/>
<FaPhoneAlt  size={20}/>
<br />
<br />
 <FaArrowCircleDown /> <input type="submit" placeholder="enter the name" />
  <button onClick={demo}>Submit</button>
  <button onClick={text}>unsubmit</button>
  <button onClick={text1}>Information</button>
  <button onClick={text2}>submit</button>
  <button onClick={text3}>Question</button>
  <br />
  <br />

   <FaFacebook /> facebook
   <br />
   <br />
   <FaInstagram />Instagram
   <br />
   <br />
   <FaXTwitter />Twitter
  </>
 )

   }
   export default App;