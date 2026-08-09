import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation Schema
const schema = yup.object({
  name: yup
    .string()
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),

  rating: yup
    .number()
    .typeError("Rating is required")
    .required("Rating is required")
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),

  feedback: yup
    .string()
    .required("Feedback is required"),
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
            Feedback Form
          </h2>

          <form onSubmit={handleSubmit(formData)}>

            {/* Name */}
            <input
              {...register("name")}
              type="text"
              className="form-control mb-2"
              placeholder="Enter Name"
            />
            <p className="text-danger">{errors.name?.message}</p>

            {/* Email */}
            <input
              {...register("email")}
              type="email"
              className="form-control mb-2"
              placeholder="Enter Email"
            />
            <p className="text-danger">{errors.email?.message}</p>

            {/* Rating */}
            <input
              {...register("rating")}
              type="number"
              className="form-control mb-2"
              placeholder="Rating (1-5)"
            />
            <p className="text-danger">{errors.rating?.message}</p>

            {/* Feedback */}
            <textarea
              {...register("feedback")}
              className="form-control mb-2"
              rows="4"
              placeholder="Enter Feedback"
            ></textarea>
            <p className="text-danger">{errors.feedback?.message}</p>

            <button type="submit" className="btn btn-success w-100">
              Submit Feedback
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default App;