"use client";

import { useForm } from "react-hook-form";
import { internService } from "@/services/intern.service";


export default function InternForm() {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
  const result = await internService.create({
    ...data,
    status: "SELECTED",
  });

  console.log(result);
};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <input
        {...register("first_name")}
        placeholder="First Name"
        className="border p-2 w-full"
      />

      <input
        {...register("last_name")}
        placeholder="Last Name"
        className="border p-2 w-full"
      />

      <input
        {...register("email")}
        placeholder="Email"
        className="border p-2 w-full"
      />

      <button
        type="submit"
        className="bg-black text-white px-4 py-2"
      >
        Save Intern
      </button>
    </form>
  );
}