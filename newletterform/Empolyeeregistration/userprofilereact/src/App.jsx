import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation Schema
const schema = yup.object({
  firstName: yup.string().required("First Name is required"),

  lastName: yup.string().required("Last Name is required"),

  username: yup
    .string()
    .required("Username is required")
    .min(5, "Username must be at least 5 characters"),

  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Phone must contain exactly 10 digits"),

  city: yup.string().required("City is required"),
});

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const formData = (data) => {
    console.log(data);
    
  
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <h2 className="text-center text-primary mb-4">
            User Profile Form
          </h2>

          <form onSubmit={handleSubmit(formData)}>

            {/* First Name */}
            <input
              {...register("firstName")}
              type="text"
              className="form-control mb-2"
              placeholder="First Name"
            />
            <p className="text-danger">{errors.firstName?.message}</p>

            {/* Last Name */}
            <input
              {...register("lastName")}
              type="text"
              className="form-control mb-2"
              placeholder="Last Name"
            />
            <p className="text-danger">{errors.lastName?.message}</p>

            {/* Username */}
            <input
              {...register("username")}
              type="text"
              className="form-control mb-2"
              placeholder="Username"
            />
            <p className="text-danger">{errors.username?.message}</p>

            {/* Phone */}
            <input
              {...register("phone")}
              type="text"
              className="form-control mb-2"
              placeholder="Phone Number"
            />
            <p className="text-danger">{errors.phone?.message}</p>

            {/* City */}
            <input
              {...register("city")}
              type="text"
              className="form-control mb-2"
              placeholder="City"
            />
            <p className="text-danger">{errors.city?.message}</p>

            <button type="submit" className="btn btn-success w-100">
              Save Profile
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default App;