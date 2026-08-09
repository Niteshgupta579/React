import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation Schema
const schema = yup.object({
  currentPassword: yup
    .string()
    .required("Current Password is required"),

  newPassword: yup
    .string()
    .required("New Password is required")
    .min(8, "New Password must be at least 8 characters"),

  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("newPassword")], "Passwords do not match"),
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
            Change Password
          </h2>

          <form onSubmit={handleSubmit(formData)}>

            {/* Current Password */}
            <input
              {...register("currentPassword")}
              type="password"
              className="form-control mb-2"
              placeholder="Current Password"
            />
            <p className="text-danger">
              {errors.currentPassword?.message}
            </p>

            {/* New Password */}
            <input
              {...register("newPassword")}
              type="password"
              className="form-control mb-2"
              placeholder="New Password"
            />
            <p className="text-danger">
              {errors.newPassword?.message}
            </p>

            {/* Confirm Password */}
            <input
              {...register("confirmPassword")}
              type="password"
              className="form-control mb-2"
              placeholder="Confirm Password"
            />
            <p className="text-danger">
              {errors.confirmPassword?.message}
            </p>

            <button type="submit" className="btn btn-success w-100">
              Change Password
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default App;