import CompostProcessForm from "@/components/Form/CompostProcessForm";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
  return (
    <div>
      <ProtectedRoute>
        <NavBar />
        <CompostProcessForm />
      </ProtectedRoute>
    </div>
  );
}
