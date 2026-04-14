import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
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

const AdvancedForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Password Strength Logic
  const password = watch("password", "");

  const getStrength = () => {
    if (password.length > 8) return "strong";
    if (password.length > 5) return "medium";
    return "weak";
  };

  // Submit
  const onSubmit = async (data) => {
    try {
      setSuccess("");

      // Fake API (replace with real backend)
      await axios.post("https://jsonplaceholder.typicode.com/posts", data);

      setSuccess("✅ Successfully submitted!");
      reset();
    } catch (err) {
      setSuccess("❌ API Error");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>

      {/* Name */}
      <div className="form-group">
        <label>Full Name</label>
        <input {...register("name")} />
        <p className="error">{errors.name?.message}</p>
      </div>

      {/* Email */}
      <div className="form-group">
        <label>Email</label>
        <input {...register("email")} />
        <p className="error">{errors.email?.message}</p>
      </div>

      {/* Phone */}
      <div className="form-group">
        <label>Phone</label>
        <input {...register("phone")} />
        <p className="error">{errors.phone?.message}</p>
      </div>

      {/* Password */}
      <div className="form-group">
        <label>Password</label>

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            {...register("password")}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            👁️
          </span>
        </div>

        {/* Strength Meter */}
        {password && (
          <div className={`strength ${getStrength()}`}>
            {getStrength()}
          </div>
        )}

        <p className="error">{errors.password?.message}</p>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>

      {success && <p className="success">{success}</p>}
    </form>
  );
};

export default AdvancedForm;