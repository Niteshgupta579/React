import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
const schema =yup
.object()
.shape({
    name:yup.string().required().min(3),
    email:yup.string().email("invaild email").required(),
    number: yup
  .string()
  .matches(/^[0-9]{10}$/, "Number must be 10 digits")
  .required("Number is required"),
    gender:yup.string().oneOf(["Male","Female","Other"],"Invaild Gender").required("gender is required"),
    date:yup.date(),
    password:yup.string().min(8,"password must can be at least 8 charcters").required("password is required"),
    confirmPassword: yup
  .string()
  .oneOf([yup.ref("password")], "Passwords do not match")
  .required("Confirm Password is required"), 
     
})
const App = () => {
  const { register, handleSubmit,formState:{errors} } = useForm({
    resolver: yupResolver(schema),
  });
const formdata=(data)=>{
  console.log(data,"###########")
}
  return (
     <>
     <div className='row' >
      <div className="col-sm-3"></div>
      <div className="col-sm-6">
        <h1 className='text-danger'>#react Form</h1>
         <form onSubmit={handleSubmit(formdata)}> 
           <input {...register("name")} type="text" placeholder='Enter the Name' className='form-control mb-3' />
           {errors.name && <p className="text-danger">{errors.name.message}</p>}
           <input {...register("email")} type="email" placeholder='Enter the Email' className='form-control mb-3' />
           {errors.email && <p className="text-danger">{errors.email.message}</p>}
           <input {...register("number")} type="number" placeholder='Enter the Number'  className='form-control mb-3'/>
           <label className='mb-2'>Gender:</label><br/>

<input {...register("gender")} type="radio" id="male" name="gender" value="Male" className='mb-2'/>
<label  htmlFor="male" className='ml-3'>Male</label> 

<input{...register("gender") } type="radio" id="female" name="gender" value="Female"/>
<label htmlFor="female">Female</label> 

<input {...register("gender")} type="radio" id="other" name="gender" value="Other"/>
 <label htmlFor="other">Other</label> 
 {errors.gender && <p className="text-danger">{errors.gender.message}</p>}
  <input {...register("date")} type="date" placeholder='Enter the date'  className='form-control mb-3'/>
  <input {...register("password")} type="password" placeholder='Enter the password' className='form-control mb-3' />
   <input {...register("confirmPassword")} type="password"  placeholder='Enter the Confirm password' className='form-control mb-3' />
   <input type="submit" value="submit" className='btn btn-danger '  />
 </form> 
           
      </div>
     </div>
     </>
  )
}

export default App