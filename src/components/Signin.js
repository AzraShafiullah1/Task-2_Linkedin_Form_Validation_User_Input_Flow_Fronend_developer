import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email required"),
  password: yup.string().required("Password required"),
});

const Signin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    console.log(data);
    alert("✅ Login Successful!");
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Sign In</h2>

      <input placeholder="Email" {...register("email")} />
      <p className="error">{errors.email?.message}</p>

      <input type="password" placeholder="Password" {...register("password")} />
      <p className="error">{errors.password?.message}</p>

      <button type="submit">Sign In</button>
    </form>
  );
};

export default Signin;