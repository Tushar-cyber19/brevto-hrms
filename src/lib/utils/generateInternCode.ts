import React from "react";
import InternForm from "@/components/interns/intern-form";

export default function NewInternPage() {
  return React.createElement(
    "div",
    { className: "p-8" },
    React.createElement(
      "h1",
      { className: "text-2xl font-bold mb-6" },
      "Create Intern"
    ),
    React.createElement(InternForm, {})
  );
}


