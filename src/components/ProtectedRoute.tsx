import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

function ProtectedRoute({ children }: PropsWithChildren) {
  const { session } = useAuth();

  if (!session) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
