import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
 import { useForm } from 'react-hook-form';
 import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// const schema =yup
function Text() {
  return (
    <> 
    <div className='row'>
        <div className="col-sm-3"></div>
        <div className="col-sm-6">
            <h1 className='text-danger text-center'>
                Login Form
            </h1>
        </div>
    </div>
    </>
  )
}

export default Text