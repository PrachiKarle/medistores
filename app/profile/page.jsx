"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function Profile() {
  const [form, setForm] = useState({
    firstNm: "",
    middleNm: "",
    lastNm: "",
    mobileNo: "",
    dob: "",
    email: "",
    gender: "",
  });

  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const res = await axios.get("/api/profile");
      setProfiles(res.data);
    } catch (err) {
      console.error("Error fetching profiles:", err.message);
    }
  };

  const handler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/profile", form);
      alert(response.data.message);
      setForm({
        firstNm: "",
        middleNm: "",
        lastNm: "",
        mobileNo: "",
        dob: "",
        email: "",
        gender: "",
      });
      fetchProfiles();
    } catch (err) {
      alert(err.message);
    }
  };

  //  DELETE handler
  const deleteProfile = async (id) => {
    if (!window.confirm("Are you sure you want to delete this profile?")) return;
    try {
      await axios.delete(`/api/profile/${id}`);
      alert("Profile deleted successfully!");
      fetchProfiles(); // refresh list
    } catch (err) {
      alert("Error deleting profile: " + err.message);
    }
  };

  return (
    <>
      <div className="p-md-5 p-3 d-flex" style={{ backgroundColor: "#F2EDF3",minHeight:"100vh" }}>
        <div className="d-lg-block d-none" style={{ width: "20%" }}></div>
        <div className="p-3" style={{ backgroundColor: "white", width: "100%" }}>
          <h5>User Profile</h5>
          <h6 style={{ color: "#979797ff" }}>Personal info</h6>

          <form onSubmit={handler}>
            <div className="m-0 p-0 row">
              
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>First Name</label>
                <input
                  className="input1"
                  type="text"
                  name="firstNm"
                  value={form.firstNm}
                  onChange={(e) => setForm({ ...form, firstNm: e.target.value })}
                  placeholder="First Name"
                  required
                />
              </div>

              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Middle Name</label>
                <input
                  className="input1"
                  type="text"
                  name="middleNm"
                  value={form.middleNm}
                  onChange={(e) => setForm({ ...form, middleNm: e.target.value })}
                  placeholder="Middle Name"
                  required
                />
              </div>

              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Last Name</label>
                <input
                  className="input1"
                  type="text"
                  name="lastNm"
                  value={form.lastNm}
                  onChange={(e) => setForm({ ...form, lastNm: e.target.value })}
                  placeholder="Last Name"
                  required
                />
              </div>

              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Mobile Number</label>
                <input
                  className="input1"
                  type="number"
                  name="mobileNo"
                  value={form.mobileNo}
                  onChange={(e) => setForm({ ...form, mobileNo: e.target.value })}
                  placeholder="Mobile Number"
                  required
                />
              </div>

              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Date of Birth</label>
                <input
                  className="input1"
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  required
                />
              </div>

              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Email Id</label>
                <input
                  className="input1"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email Id"
                  required
                />
              </div>

              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Gender</label>
                <div className="input1">
                  <input
                    type="radio"
                    value="Female"
                    name="gender"
                    checked={form.gender === "Female"}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="me-4"
                  />
                  <b className="fw-normal" style={{ fontSize: "medium" }}>
                    F
                  </b>

                  <input
                    type="radio"
                    value="Male"
                    name="gender"
                    checked={form.gender === "Male"}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="mx-4"
                  />
                  <b className="fw-normal" style={{ fontSize: "medium" }}>
                    M
                  </b>
                </div>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 col-sm-6 col-12 ms-auto">
              <button type="submit" className="btn btn-outline-dark px-4 py-2">
                Add
              </button>
            </div>
          </form>

          {/* Profile Table */}
          <div className="p-3 row m-0">
            <table
              className="table table-hover table-bordered table-responsive"
              style={{ width: "100%" }}
            >
              <thead>
                <tr className="tr1">
                  <th>First Name</th>
                  <th>Middle Name</th>
                  <th>Last Name</th>
                  <th>Mobile</th>
                  <th>Date of Birth</th>
                  <th>Email Id</th>
                  <th>Gender</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {profiles.length > 0 ? (
                  profiles.map((p) => (
                    <tr key={p.id}>
                      <td>{p.firstNm}</td>
                      <td>{p.middleNm}</td>
                      <td>{p.lastNm}</td>
                      <td>{p.mobileNo}</td>
                      <td>{new Date(p.dob).toISOString().split("T")[0]}</td>
                      <td>{p.email}</td>
                      <td>{p.gender}</td>
                      <td>
                        <button
                          onClick={() => deleteProfile(p.id)}
                          className="btn btn-sm"
                        >
                          <i className="bi bi-trash text-danger"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center text-muted">
                      No profiles found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
