import WasteForm from "@/components/Form/WasteForm";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
  return (
    <div>
      <ProtectedRoute>
        <NavBar />
      <WasteForm />
      </ProtectedRoute>
    </div>
  );
}
