"use client";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Footer from "./footer";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await signIn("Credentials", {
      username: form.username,
      password: form.password,
      redirect: false,
    });

    console.log(res?.error);
    // if (res?.error) {
    //   alert(res?.error || "Login failed");
    // } else {
    //   router.push("/sales");
    // }
  };
  return (
    <>
      <div
        className="row m-0 p-0 d-flex justify-content-center align-items-center"
        style={{ width: "100%", height: "110vh", backgroundColor: "#F2EDF3" }}
      >
        <div className="col-md-3 col-sm-6 col-12 p-5 bg-light">
          <h4 className="mb-5">The Medicine</h4>

          <h6>Hello! Lets get started</h6>
          <h6 className="fw-normal mb-3">Sign in to continue.</h6>

          <form onSubmit={handleLogin}>
            <div className="form-group my-3">
              <input
                type="text"
                name="username"
                className="form-control p-3"
                placeholder="Username"
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
              />
            </div>
            <div className="form-group my-3">
              <input
                type="password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                name="password"
                className="form-control p-3"
                placeholder="Password"
                required
              />
            </div>

            <button
              className="btn form-control p-3"
              style={{ backgroundColor: "#C497FF", color: "white" }}
            >
              SIGN IN
            </button>
          </form>

          <div className="d-flex justify-content-between my-2">
            <b className="text-secondary fw-normal">
              <input type="checkbox" className="fs-large" /> Keep me signed in
            </b>
            <a className="text-dark">Forget Password?</a>
          </div>

          <button
            type="button"
            className="btn form-control my-3 p-3"
            style={{ backgroundColor: "#3B579D", color: "white" }}
          >
            Connect Using Facebook
          </button>

          <h6 className="fw-normal text-center">
            Don't have an account?{" "}
            <a
              href="/registerUser"
              className="text-decoration-none"
              style={{ color: "#C698FF" }}
            >
              Create
            </a>
          </h6>
        </div>
      </div>
      
    </>
  );
}
