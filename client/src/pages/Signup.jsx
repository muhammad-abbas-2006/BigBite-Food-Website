import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import api from "../lib/axios";

const signupSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    role: z.enum(["user", "admin"], {
      required_error: "Please select a role",
    }),
    restaurantName: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine((data) => {
    if (data.role === "admin" && !data.restaurantName) {
      return false;
    }
    return true;
  }, {
    message: "Restaurant name is required for partners",
    path: ["restaurantName"],
  });


export default function Signup() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const role = watch("role");

 const onSubmit = async (data) => {
  setServerError("");
  try {
    const response = await api.post("/auth/signup", {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
      restaurantName: data.role === "admin" ? data.restaurantName : undefined,
    });

    if (response.status === 201) {
      navigate("/login");
    }
  } catch (err) {
    console.error(err);
    setServerError(err.response?.data?.message || "Signup failed");
  }
};


  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-2 mb-8">
        <div className="flex justify-center text-5xl mb-4">🍕</div>
        <h2 className="text-3xl font-bold font-display text-[var(--color-primary)] mb-2 text-center">
          Join BigBite
        </h2>
        <p className="text-center text-gray-600 text-sm">
          Create an account and start ordering delicious food now!
        </p>
      </div>

      {serverError && (
        <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Full Name</label>
          <Input
            {...register("name")}
            placeholder="John Doe"
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <Input
            {...register("email")}
            placeholder="name@example.com"
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Password</label>
          <Input
            type="password"
            {...register("password")}
            placeholder="••••••••"
            className={errors.password ? "border-red-500" : ""}
          />
          {errors.password && (
            <p className="text-xs text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Confirm Password</label>
          <Input
            type="password"
            {...register("confirmPassword")}
            placeholder="••••••••"
            className={errors.confirmPassword ? "border-red-500" : ""}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Role Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Account Type</label>

          <select
            {...register("role")}
            className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] 
      ${errors.role ? "border-red-500" : ""}`}
            defaultValue=""
          >
            <option value="" disabled>
              Select your account type
            </option>
            <option value="user">🍽️ Foodie (Customer)</option>
            <option value="admin">🍳 Restaurant Partner</option>
          </select>

          {errors.role && (
            <p className="text-xs text-red-500">{errors.role.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            {role === "admin" 
              ? "Partner with BigBite and start selling!" 
              : "Order and enjoy delicious meals!"}
          </p>
        </div>

        {/* Restaurant Name (Only for Admins) */}
        {role === "admin" && (
          <div className="space-y-2">
            <label className="text-sm font-medium">🏪 Restaurant Name</label>
            <Input
              {...register("restaurantName")}
              placeholder="Enter your restaurant name"
              className={errors.restaurantName ? "border-red-500" : ""}
            />
            {errors.restaurantName && (
              <p className="text-xs text-red-500">{errors.restaurantName.message}</p>
            )}
          </div>
        )}


        <Button type="submit" className="w-full mt-2 bg-[var(--color-primary)] hover:opacity-95" disabled={isSubmitting}>
          {isSubmitting ? "🔄 Creating..." : "✨ Join BigBite"}
        </Button>
      </form>

      <div className="mt-6 text-center text-sm">
        <span className="text-gray-500">Already have an account? </span>
        <Link
          to="/login"
          className="font-bold text-[var(--color-primary)] hover:underline"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
