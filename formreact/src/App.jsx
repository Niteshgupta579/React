// // 
// import React, { useState } from 'react'

// const App = () => {
//       const [count,setCount] = useState(0)

//   return (
//     <>
//      <button onClick={()=> {if(count<10)  setCount(count+1)}}>+</button>{count}<button onClick={()=> {if(count>0)setCount(count-1)}}>-</button> 
//     </>
//   )
// }

// export default App
import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
const schema = yup
  .object()
  .shape({
    name: yup.string().required(),
    email: yup.string().required(),
  })
const App = () => {
   const { register, handleSubmit ,formState:{errors} } = useForm({
    resolver: yupResolver(schema),
  });
   const demo=(data)=>{
    console.log(data,"#########");
   }
   
  return (
  <>
  <div className='row'>
    <div className='col-sm-3'></div>
    <div className='col-sm-6 '>
       <h1 className='text-center'>#react <span className='text-danger'>Form</span></h1>
         <form onSubmit={handleSubmit(demo)}>
       <input {...register('name')} type="text" placeholder='enter your name' className='form-control mb-2' />
       {errors.name && <p></p>}
       <input {...register('email')} type="email" placeholder='Enter the email' className='form-control mb-2' />
       <input type="submit" value="submit" className='btn btn-warning w-100 text-light mb-2 ' />
       </form>
    </div>
  </div>
  </>
  )
}

export default App