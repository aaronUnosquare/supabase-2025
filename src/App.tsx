import { Navigate } from "react-router";
import { useAuth } from "./hooks/useAuth";
import Signup from "./components/Signup";

function App() {
  const { session } = useAuth();

  if (session) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div>
      <Signup />
    </div>
  );
}

export default App;
