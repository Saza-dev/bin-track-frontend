import CompostSellingForm from "@/components/Form/ComposteSellingFrom";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
  return (
    <div>
      <ProtectedRoute>
        <NavBar />
        <CompostSellingForm/>
      </ProtectedRoute>
    </div>
  );
}
