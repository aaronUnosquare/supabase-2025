import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { signupNewUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signupNewUser(email, password);
      console.log("results", result);

      if (!result.success) {
        setError(result.error.message);
      }

      if (result.success) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("An error occurred while signing up:", error);
      setError("An error occurred while signing up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form className="max-w-md m-auto pt-24" onSubmit={handleSubmit}>
        <h2 className="font-bold pb-2">Sign up today!</h2>
        <p>
          Already have an account? <Link to="/signin">Sign in!</Link>
        </p>
        <div className="flex flex-col py-4">
          <input
            className="p-3 mt-6"
            type="email"
            name="email"
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="p-3 mt-6"
            type="password"
            name="password"
            placeholder="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="mt-6 w-full" disabled={loading}>
            Sing up
          </button>
          {error && <p className="text-red-600 text-center pt-4">{error}</p>}
        </div>
      </form>
    </div>
  );
}

export default Signup;
