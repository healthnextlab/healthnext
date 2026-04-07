import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

const PortalRedirect = () => {
  const { user, roles, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return <Navigate to="/staff-login" replace />;

  if (roles.includes("admin")) return <Navigate to="/portal/admin" replace />;
  if (roles.includes("sales")) return <Navigate to="/portal/sales" replace />;
  if (roles.includes("reception")) return <Navigate to="/portal/reception" replace />;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-muted-foreground">No role assigned. Contact admin.</p>
    </div>
  );
};

export default PortalRedirect;
