import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
function Dashboard() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl">Dashboard</h1>
      <h2>Welcome, {session?.user?.email}</h2>
      <div>
        <button
          type="button"
          className="hover:cursor-pointer border inline-block px-4 py-3 mt-4"
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
export default Dashboard;
