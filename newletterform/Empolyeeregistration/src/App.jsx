import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation Schema
const schema = yup.object({
  employeeId: yup.string().required("Employee ID is required"),

  name: yup.string().required("Name is required"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),

  department: yup.string().required("Department is required"),

  salary: yup
    .number()
    .typeError("Salary must be a number")
    .positive("Salary must be positive")
    .required("Salary is required"),

  joiningDate: yup.string().required("Joining Date is required"),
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
            Employee Registration
          </h2>

          <form onSubmit={handleSubmit(formData)}>

            {/* Employee ID */}
            <input
              {...register("employeeId")}
              type="text"
              className="form-control mb-2"
              placeholder="Employee ID"
            />
            <p className="text-danger">{errors.employeeId?.message}</p>

            {/* Name */}
            <input
              {...register("name")}
              type="text"
              className="form-control mb-2"
              placeholder="Employee Name"
            />
            <p className="text-danger">{errors.name?.message}</p>

            {/* Email */}
            <input
              {...register("email")}
              type="email"
              className="form-control mb-2"
              placeholder="Employee Email"
            />
            <p className="text-danger">{errors.email?.message}</p>

            {/* Department */}
            <select
              {...register("department")}
              className="form-control mb-2"
            >
              <option value="">Select Department</option>
              <option>HR</option>
              <option>IT</option>
              <option>Finance</option>
              <option>Marketing</option>
              <option>Sales</option>
            </select>
            <p className="text-danger">{errors.department?.message}</p>

            {/* Salary */}
            <input
              {...register("salary")}
              type="number"
              className="form-control mb-2"
              placeholder="Salary"
            />
            <p className="text-danger">{errors.salary?.message}</p>

            {/* Joining Date */}
            <input
              {...register("joiningDate")}
              type="date"
              className="form-control mb-2"
            />
            <p className="text-danger">{errors.joiningDate?.message}</p>

            <button type="submit" className="btn btn-success w-100">
              Register Employee
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default App;