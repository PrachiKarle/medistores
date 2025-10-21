"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function Register() {
  const [form, setForm] = useState({ username: "", password: "", role: "" });
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.error) {
      setMsg(data.error);
    } else {
      router.push("/");
    }
  };
  return (
    <>
      {" "}
      <div
        className="row m-0 p-5 d-flex justify-content-center align-items-center"
        style={{ width: "100%", height: "110vh", backgroundColor: "#F2EDF3" }}
      >
        <div className="col-md-3 col-sm-6 col-12 p-5 bg-light">
          <h4 className="mb-5">The Medicine</h4>

          <h6>New here?</h6>
          <h6 className="fw-normal mb-3">
            Signing up is easy. It only takes a few steps
          </h6>

          <form onSubmit={handleSubmit}>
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
            <div className="form-group my-3">
              <input
                type="radio"
                value="dealer"
                name="role"
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />{" "}
              Dealer
              <input
                type="radio"
                value="retailer"
                name="role"
                className="ms-3"
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />{" "}
              Retailer
            </div>

            <button
              className="btn form-control p-3"
              style={{ backgroundColor: "#C497FF", color: "white" }}
            >
              SIGN UP
            </button>
          </form>

          {msg && <p>{msg}</p>}

          <h6 className="fw-normal text-center">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-decoration-none"
              style={{ color: "#C698FF" }}
            >
              Login
            </a>
          </h6>
        </div>
      </div>
    </>
  );
}
