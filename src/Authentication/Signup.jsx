import React, { useState, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router";
import { AuthContext } from "../contex/AuthContex";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import logo from "../assets/back2study_logo.jpeg";
import backgroundImage from "../assets/back-to-school-vector.jpg";
// import { updateProfile } from "firebase/auth";
import { seveUserinDb } from "../api/utils";
// import { updateProfile } from "firebase/auth"; // ✅ If using Firebase

const Signup = () => {
  const { signup, google } = useContext(AuthContext);

  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location?.state?.from || "/";


  const handelgoogle = async () => {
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

  const handleSignup = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const obj = Object.fromEntries(formData.entries());
    const { email, password, }=obj
    console.log(obj)


    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error("Password must contain at least 6 characters, including uppercase, lowercase, and a number.", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
      });
      return;
    }



    signup(email, password)
      .then(async (userCredential) => {
        // Signed in 
        const user = userCredential.user;
        console.log(user)
        const userData = {
          name:obj?.username,
          email: user?.email,
          image:obj?. profile?.name,
        };

        await seveUserinDb(userData);
        toast.success('Signed up successfully', {
          position: "top-right",
          autoClose: 5000,
          theme: "light",
        });
        navigate('/');
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage)
      });



  };

  return (
    <div
      className="min-h-screen py-20 bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
      }}
    >
      <div>
        <Link to="/">
          <div className="flex justify-center items-center mb-3">
            <img className="w-6 h-6" src={logo} alt="Logo" />
            <h1 className="font-bold text-2xl ml-2">Time2Study</h1>
          </div>
        </Link>

        <div className="w-96 p-8 space-y-6 bg-white bg-opacity-90 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Create an Account
          </h2>

          <form onSubmit={handleSignup} className="space-y-5">
            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="block mb-1 text-sm font-medium text-gray-600"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {/* Profile Image */}
            <div>
              <label
                htmlFor="profile"
                className="block mb-1 text-sm font-medium text-gray-600"
              >
                Profile Image
              </label>
              <input
                type="file"
                id="profile"
                name="profile"
                accept="image/*"
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block mb-1 text-sm font-medium text-gray-600"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label
                htmlFor="password"
                className="block mb-1 text-sm font-medium text-gray-600"
              >
                Password
              </label>
              <input
                type={showPass ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <span
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-10 cursor-pointer text-gray-500"
              >
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label
                htmlFor="confirmPassword"
                className="block mb-1 text-sm font-medium text-gray-600"
              >
                Confirm Password
              </label>
              <input
                type={showConfirmPass ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <span
                onClick={() => setShowConfirmPass(!showConfirmPass)}
                className="absolute right-3 top-10 cursor-pointer text-gray-500"
              >
                {showConfirmPass ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-md transition"
            >
              Sign Up
            </button>
          </form>

          <div className="flex items-center justify-center space-x-2">
            <span className="h-px w-16 bg-gray-300"></span>
            <span className="text-sm text-gray-500">or sign up with</span>
            <span className="h-px w-16 bg-gray-300"></span>
          </div>

          <button
            onClick={handelgoogle}
            className="btn bg-white text-black border-[#e5e5e5] flex items-center gap-2 px-4 py-2 rounded w-full justify-center"
          >
            <svg aria-label="Google logo" width="16" height="16" viewBox="0 0 512 512">
              <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341" />
              <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57" />
              <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73" />
              <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55" />
            </svg>
            Login with Google
          </button>

          <p className="text-sm text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-violet-600 hover:underline font-medium">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
