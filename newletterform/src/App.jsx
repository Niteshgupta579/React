import React from "react";
import "bootstrap/dist/css/bootstrap.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
});

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const formdata = (data) => {
    console.log(data);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center text-danger mb-4">Login Form</h2>

          <form onSubmit={handleSubmit(formdata)}>
            <input
              {...register("name")}
              type="text"
              className="form-control mb-2"
              placeholder="Enter your name"
            />
            <p className="text-danger">{errors.name?.message}</p>

            <input
              {...register("email")}
              type="email"
              className="form-control mb-2"
              placeholder="Enter your email"
            />
            <p className="text-danger">{errors.email?.message}</p>

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;