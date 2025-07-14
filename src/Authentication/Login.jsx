import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router"; // ✅ Correct import
import { AuthContext } from "../contex/AuthContex";
import { toast } from "react-toastify";
import backgroundImage from "../assets/back-to-school-vector.jpg";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { seveUserinDb } from "../api/utils"; // ✅ Keep if your function is really named like this

const Login = () => {
  const { uselogin, google, handelForgetpass } = useContext(AuthContext);
  const [emailInput, setEmailInput] = useState("");
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location?.state?.from || "/";

  // ✅ Google Login
  const handleGoogle = async () => {
    google()
      .then(async (result) => {

        // const credential = GoogleAuthProvider.credentialFromResult(result);
        // const token = credential.accessToken;


        // The signed-in user info.
        const user = result.user;
        console.log(user)
        const userData = {
          name: user?.displayName,
          email: user?.email,
          image: user?.photoURL,
        };

        await seveUserinDb(userData);

        toast.success("Sign in with Google successful!");
        navigate(from);


      }).catch((error) => {
        // Handle Errors here.
        console.log(error)
        // ...
      });
  };

  // ✅ Email/Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const userCredential = await uselogin(email, password);
      const user = userCredential.user;

      const userData = {
        name: user?.displayName,
        email: user?.email,
        image: user?.photoURL,
      };

      await seveUserinDb(userData);

      toast.success("Login successfully", {
        position: "top-right",
        autoClose: 5000,
        theme: "colored",
      });

      navigate(from);
    } catch (error) {
      console.log(error.code, error.message);

      if (error.code === "auth/wrong-password") {
        toast.error("Wrong password. Please try again.");
      } else if (error.code === "auth/user-not-found") {
        toast.error("User not found. Please sign up first.");
      } else if (error.code === "auth/invalid-email") {
        toast.error("Invalid email format.");
      } else {
        toast.error("Login failed. Check credentials.");
      }
    }
  };

  // ✅ Forgot Password
  const handleForgotPassword = () => {
    if (!emailInput) {
      toast.error("Please enter your email first.");
      return;
    }

    handelForgetpass(emailInput)
      .then(() => {
        toast.success("Password reset email sent!");
      })
      .catch((error) => {
        console.error("Reset error:", error);
        toast.error("Failed to send reset email.");
      });
  };

  return (
    <div
      className="min-h-screen bg-center bg-cover flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-md p-8 space-y-6 bg-white bg-opacity-90 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-gray-800">Login to Your Account</h2>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type={showPass ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />
            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-[38px] cursor-pointer text-gray-500"
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </span>

            <div className="text-right mt-1">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-violet-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-md transition"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center space-x-2">
          <span className="h-px w-16 bg-gray-300"></span>
          <span className="text-sm text-gray-500">or log in with</span>
          <span className="h-px w-16 bg-gray-300"></span>
        </div>

        {/* Social Login */}
        <div className="flex justify-center space-x-4">
          <button
            aria-label="Login with Google"
            onClick={handleGoogle}
            className="p-2 border rounded-full hover:bg-gray-100"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
          </button>
        </div>

        {/* Signup Link */}
        <p className="text-sm text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-violet-600 hover:underline font-medium">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
