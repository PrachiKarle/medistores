"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Transport() {
  //transport details data
  const [d, setD] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        var d = await axios.get("/api/transport");
        setD(d.data);
        console.log("Data fetched Successfully");
      } catch (err) {
        console.log(err.message);
      }
    }
    fetchData();
  }, []);

  const [details, setDetails] = useState({
    city: "",
    transportNm: "",
    address: "",
    transportType: "",
  });

  //add transport

  const handler = async (e) => {
    try {
      e.preventDefault();

      const response = await axios.post("/api/transport", details);
      alert(response.data.message);
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  //delete transportdetails data
  const deleteTransport = async (id) => {
    if (confirm("Are you sure you want to delete this record?")) {
      try {
        const res = await axios.delete(`/api/transport/${id}`);
        alert(res.data.message);
        window.location.reload();
      } catch (error) {
        console.error("Delete failed:", error.response?.data || error.message);
      }
    }
  };

  const filterdata=()=>{
    setD(d.filter((val)=>{return val.transportNm==search}));
  }
  return (
    <>
      <div
        className="p-md-5 p-3 d-flex"
        style={{
          width: "100%",
          backgroundColor: "#F2EDF3",
          minHeight: "100vh",
        }}
      >
        <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
        <div className="p-5" style={{ backgroundColor: "#F2EDF3" }}>
          <div
            className="container-fluid m-0 p-4"
            style={{ backgroundColor: "white" }}
          >
            <h5>Transport Details</h5>

            <form onSubmit={handler}>
              <div className="row m-0 p-0 form-group my-2">
                <div className="col-md-6 col-12 d-flex justify-content-between my-3">
                  <label>City</label>
                  <select
                    className="p-1 text-secondary input1"
                    name="city"
                    onChange={(e) =>
                      setDetails({ ...details, city: e.target.value })
                    }
                  >
                    <option value=""></option>
                    <option value="select">Select City</option>
                  </select>
                </div>
                <div className="col-md-6 col-12 d-flex justify-content-between my-3">
                  <label>Transport Name</label>
                  <input
                    className="p-2 text-secondary input1"
                    type="text"
                    name="transportNm"
                    onChange={(e) =>
                      setDetails({ ...details, transportNm: e.target.value })
                    }
                    placeholder="Transport Name"
                  />
                </div>
                <div className="col-md-6 col-12 d-flex justify-content-between my-3">
                  <label>Address</label>
                  <input
                    className="p-2 text-secondary input1"
                    type="text"
                    name="address"
                    onChange={(e) =>
                      setDetails({ ...details, address: e.target.value })
                    }
                    placeholder="Address"
                  />
                </div>
                <div className="col-md-6 col-12 d-flex justify-content-between my-3">
                  <label>Transport Type</label>
                  <input
                    className="p-2 text-secondary input1"
                    type="text"
                    name="transportType"
                    onChange={(e) =>
                      setDetails({ ...details, transportType: e.target.value })
                    }
                    placeholder="Transport Type"
                  />
                </div>
                <div className="col-lg-4 col-md-6 col-12 d-flex justify-content-between my-3 ms-auto">
                  <button
                    type="submit"
                    className="btn btn-outline-dark px-4 py-2 mx-3"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDetails({
                        city: "",
                        transportNm: "",
                        address: "",
                        transportType: "",
                      })
                    }
                    className="btn btn-outline-info px-4 py-2 mx-3"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </form>

            {/* Transport Details List */}
            <div
              className="m-0 p-0"
              style={{ width: "100%", backgroundColor: "white" }}
            >
              <div
                className="row m-0 p-2"
                style={{ backgroundColor: "#1769FF" }}
              >
                <div className="col-md-6 col-12 d-flex align-items-center">
                  <h5 className="text-light" style={{ fontSize: "16px" }}>
                    Transport Details List
                  </h5>
                </div>
                <div className="col-md-6 col-12 d-flex">
                  <input
                    type="text"
                    onChange={(e) => {
                      setSearch(e.target.value);
                    }}
                    placeholder="Search By Transport Name"
                    className="form-control text-secondary"
                  />
                  <button onClick={filterdata} className="btn btn-secondary">
                    <i className="bi bi-search"></i>
                  </button>
                </div>
              </div>
              <div className="row m-0 p-md-3 p-0">
                <table
                  className="table table-borderd table-hover table-responsive"
                  width="100%"
                >
                  <thead>
                    <tr className="tr1">
                      <th>City</th>
                      <th>Transport Name</th>
                      <th>Address</th>
                      <th>Transport Type</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.map((val) => {
                      return (
                        <tr key={val.id}>
                          <td>{val.city}</td>
                          <td>{val.transportNm}</td>
                          <td>{val.address}</td>
                          <td>{val.transportType}</td>
                          <td className="d-flex justify-content-around">
                            <Link
                              href={`/edit_transport?id=${val.id}`}
                              className="text-decoration-none"
                            >
                              <i className="bi bi-pencil-square text-success fw-bold"></i>
                            </Link>
                            <i
                              className="bi bi-archive text-danger fw-bold"
                              onClick={() => deleteTransport(val.id)}
                            ></i>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
