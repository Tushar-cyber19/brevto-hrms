import PageContainer from "@/components/layout/page-container";
import EmployeeForm from "@/components/employees/employee-form";

export default function AddEmployeePage() {
  return (
    <PageContainer>
      <h1 className="text-2xl font-bold mb-6">Add Employee</h1>

      <EmployeeForm />
    </PageContainer>
  );
}



