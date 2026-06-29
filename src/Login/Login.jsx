import { useState } from "react";
import background_banner from "../assets/background_banner.jpg";

function Login() {
  const [signState, setSignState] = useState("Sign In");
  return (
    <>
      <div
        className="h-screen px-[8%] py-5 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(#0000007e, #0000007e), url(${background_banner})`,
        }}
      >
        <img src="" alt="" />
        <div className="text-white w-full max-w-[450px] bg-black/75 rounded-[4px] p-[60px] mx-auto">
          <h1 className="text-[32px] font-medium mb-[28px]">
            {signState == "Sign In" ? "Sign In" : "Sign Up"}
          </h1>
          <form action="">
            {signState == "Sign Up" && (
              <input
                type="text"
                placeholder="Your Name"
                className=" w-full h-[50px] bg-[#333] text-white my-3 border-0 outline-none rounded-[4px] px-5 py-4 text-[16px] font-medium   placeholder:text-[16px] placeholder:font-medium"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              className=" w-full h-[50px] bg-[#333] text-white my-3 border-0 outline-none rounded-[4px] px-5 py-4 text-[16px] font-medium   placeholder:text-[16px] placeholder:font-medium"
            />
            <input
              type="password"
              placeholder="Password"
              className=" w-full h-[50px] bg-[#333] text-white my-3 border-0 outline-none rounded-[4px] px-5 py-4 text-[16px] font-medium   placeholder:text-[16px] placeholder:font-medium"
            />
            <button className="w-full border-0 outline-none p-4 bg-[#e50914] text-white rounded-[4px] text-[16px] font-medium mt-5 cursor-pointer">
              {signState == "Sign In" ? "Sign In" : "Sign Up"}
            </button>
            <div className="flex items-center justify-between mt-[5px]">
              <div className="flex items-center gap-x-[5px]">
                <input type="checkbox" />
                <label htmlFor="">Remember Me</label>
              </div>
              <p>Need Help?</p>
            </div>
          </form>
          {signState == "Sign In" ? (
            <div className="flex items-center gap-x-[10px] mt-[20px]">
              <p className="text-[#737373]">New to Netflix</p>
              <span
                onClick={() => setSignState("Sign Up")}
                className="ml-[6px] text-white font-medium cursor-pointer"
              >
                Sign Up
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-x-[10px] mt-[20px]">
              <p className="text-[#737373]">Already have an account</p>
              <span
                onClick={() => setSignState("Sign In")}
                className="ml-[6px] text-white font-medium cursor-pointer"
              >
                Sign In
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Login;
