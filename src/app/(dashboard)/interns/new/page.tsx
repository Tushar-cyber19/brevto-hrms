import InternForm from "@/components/interns/intern-form";

export default function NewInternPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Create Intern
      </h1>

      <InternForm />
    </div>
  );
}