import { useState, useContext } from "react";
import { authDataContext } from "../Context/authDataContext";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from 'axios';
function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { serverUrl } = useContext(authDataContext);
  let {userData, setUserData} = useContext(authDataContext);
  const navigate = useNavigate();
   
const handleSignUp = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
   const result = await axios.post(
    `${serverUrl}/api/auth/signup`,
    { name, email, password },
    { withCredentials: true }
);

setUserData(result.data);
navigate("/");
  } catch (error) {
    setError(
      error.response?.data?.message ||
        "Unable to create an account. Please try again.",
    );
  } finally {
    setLoading(false);
  }
};

  return (
    


<div
  className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat p-4"
  style={{
    backgroundImage: "url('/src/pages/signupBG.avif')",
  }}
>
<Link
  to="/"
  className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-gray-700 shadow hover:text-rose-500"
  aria-label="Back to home"
>
  <span aria-hidden="true">←</span>
</Link>
      <form className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-xl" onSubmit={handleSignUp}>
        <h1 className="text-center text-3xl font-bold text-rose-500">
          Create an Account
        </h1>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="username" className="mb-1 block font-medium">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter your username"
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-rose-500"
            required onChange={(e)=>setName(e.target.value)} value={name}/>
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-rose-500"
            required  onChange={(e)=>setEmail(e.target.value)} value={email}/>
        </div>

<div>
  <label
    htmlFor="password"
    className="mb-1 block font-medium"
  >
    Password
  </label>

  <div className="relative">
    <input
      id="password"
      name="password"
      type={showPassword ? "text" : "password"}
      placeholder="Enter your password"
      className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-rose-500"
      required  onChange={(e)=>setPassword(e.target.value)} value={password}/>

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? (
        <EyeOff size={20} />
      ) : (
        <Eye size={20} />
      )}
    </button>
  </div>
</div>


        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-rose-500">
            Log in
          </Link>
        </p>
        <button
  type="submit"
  disabled={loading}
  className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? "Creating account..." : "Sign Up"}
</button>
      </form>
    </div>
  );
}

export default SignUp;

