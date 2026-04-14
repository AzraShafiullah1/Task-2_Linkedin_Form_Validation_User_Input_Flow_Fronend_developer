import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// Validation Schema
const schema = yup.object().shape({
  name: yup.string().required("Full Name is required"),
  email: yup.string().email("Invalid email").required("Email required"),
  phone: yup.string().required("Phone required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password required"),
});

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    console.log(data);
    alert("✅ Signup Successful!");
    reset();
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Create Account</h2>

      <input placeholder="Full Name" {...register("name")} />
      <p className="error">{errors.name?.message}</p>

      <input placeholder="Email" {...register("email")} />
      <p className="error">{errors.email?.message}</p>

      <input placeholder="Phone Number" {...register("phone")} />
      <p className="error">{errors.phone?.message}</p>

      <input type="password" placeholder="Password" {...register("password")} />
      <p className="error">{errors.password?.message}</p>

      <button type="submit">Sign Up</button>
    </form>
  );
};

export default Signup;