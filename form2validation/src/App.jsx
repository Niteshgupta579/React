import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
const schema =yup
.object()
.shape({
  email:yup.string().email("invaild email").required(),
  password:yup.string().min(6,"password must can be at least 8 charcters").required("password is required"),
})
function App() {
  const { register, handleSubmit,formState:{errors} } = useForm({
    resolver: yupResolver(schema),
  });
  const formdata=(data)=>{
  console.log(data,"###########")
}
  return (
    <>
    <div className='row'>
    <div className="col-sm-3"></div>
    <h1 className='text-danger'>Login Form</h1>
    <div className="col-sm-6">
      <form onSubmit={handleSubmit(formdata)} >
      <input {...register("email")} type="email" className='form-control mb-3' placeholder='enter the email' />
       {errors.email && <p className="text-danger">{errors.email.message}</p>}
    <input {...register("password")} type="password" className='form-control mb-3' placeholder='enter the password' />
    {errors.password && <p className="text-danger">{errors.password.message}</p>}
    <input type="submit" className='btn btn-primary ' />
    </form>
     </div>
     <div className='col-sm-3'></div>
    </div>
    </>
  )
}

export default App