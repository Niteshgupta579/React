import React from "react";
import "bootstrap/dist/css/bootstrap.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation Schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is compulsory"),

  subject: yup
    .string()
    .required("Subject is required"),

  text: yup
    .string()
    .required("Message is required")
    .min(20, "Message must be at least 20 characters"),
});

const App = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const student = (data) => {
    console.log("Student Data:", data);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <h2 className="text-center text-primary mb-4">
            Contact Form
          </h2>

          <form onSubmit={handleSubmit(student)}>

            {/* Name */}
            <input
              {...register("name")}
              type="text"
              placeholder="Enter your name"
              className="form-control mb-2"
            />
            <p className="text-danger">
              {errors.name?.message}
            </p>

            {/* Email */}
            <input
              {...register("email")}
              type="email"
              placeholder="Enter your email"
              className="form-control mb-2"
            />
            <p className="text-danger">
              {errors.email?.message}
            </p>

            {/* Subject */}
            <input
              {...register("subject")}
              type="text"
              placeholder="Enter your subject"
              className="form-control mb-2"
            />
            <p className="text-danger">
              {errors.subject?.message}
            </p>

            {/* Message */}
            <textarea
              {...register("text")}
              placeholder="Enter your message"
              className="form-control mb-2"
              rows="5"
            ></textarea>
            <p className="text-danger">
              {errors.text?.message}
            </p>

            {/* Submit */}
            <input
              type="submit"
              value="Submit"
              className="btn btn-primary w-100"
            />

          </form>

        </div>
      </div>
    </div>
  );
};

export default App;