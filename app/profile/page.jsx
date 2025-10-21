"use client";

import { useState } from "react";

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


  return (
    <>
      <div className="p-md-5 p-3 d-flex" style={{ backgroundColor: "#F2EDF3" }}>
        <div className="d-lg-block d-none" style={{ width: "20%" }}></div>
        <div className="p-3" style={{ backgroundColor: "white" }}>
          <h5>User Profile</h5>

          <h6 style={{ color: "#979797ff" }}>Personal info</h6>
          <form action="" >
            <div className="m-0 p-0 row">
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>First Name</label>
                <input
                  className="input1"
                  type="text"
                  name="firstNm"
                  onChange={(e) =>
                    setForm({ ...form, firstNm: e.target.value })
                  }
                  placeholder="First Name"
                  required
                />
              </div>
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Middle Name</label>
                <input
                  className="input1"
                  type="text"
                  name="MiddleNm"
                  onChange={(e) =>
                    setForm({ ...form, middleNm: e.target.value })
                  }
                  placeholder="Middle Name"
                  required
                />
              </div>
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Last Name</label>
                <input
                  className="input1"
                  type="text"
                  name="LastNm"
                  onChange={(e) => setForm({ ...form, lastNm: e.target.value })}
                  placeholder="Last Name"
                  required
                />
              </div>
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Mobile Number</label>
                <input
                  className="input1"
                  onChange={(e) =>
                    setForm({ ...form, mobileNo: e.target.value })
                  }
                  type="number"
                  name="mobileNo"
                  placeholder="Mobile Number"
                  required
                />
              </div>
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Date of Birth</label>
                <input
                  className="input1"
                  type="date"
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  name="dob"
                  placeholder="Date of Birth"
                  required
                />
              </div>
              <div className="col-lg-4 col-md-6 col-12 my-3 d-flex justify-content-between">
                <label>Email Id</label>
                <input
                  className="input1"
                  type="email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  name="email"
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
                    className="me-4"
                    onClick={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                  />{" "}
                  <b className="fw-normal" style={{ fontSize: "medium" }}>
                    F
                  </b>
                  <input
                    type="radio"
                    value="Male"
                    name="gender"
                    className="mx-4"
                    onClick={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                  />{" "}
                  <b className="fw-normal" style={{ fontSize: "medium" }}>
                    M
                  </b>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-6 col-12 ms-auto">
              <button className="btn btn-outline-dark px-4 py-2">Add</button>
            </div>
          </form>
          <div className="p-3 row m-0">
            <table className="table table-hover table-bordered table-responsive" style={{width:"100%"}}>
              <thead>
                <tr className="tr1">
                  <th>First Name</th>
                  <th>Middle Name</th>
                  <th>Last Name</th>
                  <th>Mobile</th>
                  <th>Date of Birth</th>
                  <th>Email Id</th>
                  <th>Gender</th>
                </tr>
              </thead>
              <tbody>
                <tr></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
