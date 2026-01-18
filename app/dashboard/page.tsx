import Dashboard from "@/components/Dashboard/Dashboard";
import NavBar from "@/components/NavBar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
  return (
    <div>
      <ProtectedRoute>
        <NavBar />
        <Dashboard />
      </ProtectedRoute>
    </div>
  );
}
