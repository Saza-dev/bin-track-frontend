import ComposteForm from "@/components/Form/ComposteForm";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
  return (
    <div>
      <ProtectedRoute>
      <NavBar />
      <ComposteForm />
      </ProtectedRoute>
    </div>
  );
}
