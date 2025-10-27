"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function BankDetails() {
  //bank details data
  const [bankData, setData] = useState([]);
  async function fetchData() {
    try{
    var d = await axios.get("/api/bank");
    setData(d.data);
    }
    catch(err){
      console.log(err);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);

  //add bank details
  const [info, setInfo] = useState({
    party: "",
    bank: "",
    address: "",
    ifsc: "",
    accno: "",
    city: "",
  });

  const handler = async (e) => {
    try {
      e.preventDefault();

      const response = await axios.post("http://localhost:3000/api/bank", info);
      alert(response.data.message);
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  //delete bankdetails data
  const deleteBank = async (id) => {
    if (confirm("Are you sure you want to delete this record?")) {
      try {
        const res = await axios.delete(`/api/bank/${id}`);
        alert(res.data.message);
        window.location.reload();
      } catch (error) {
        console.error("Delete failed:", error.response?.data || error.message);
      }
    }
  };

  return (
    <>
      <div
        className="p-0 d-flex"
        style={{ width: "100%", backgroundColor: "#F2EDF3",minHeight:"100vh" }}
      >
        <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
        <div className="p-5" style={{ backgroundColor: "#F2EDF3" }}>
          <div className="row m-0 p-4" style={{ backgroundColor: "white" }}>
            <h5 className="my-2">Bank Details</h5>

            <form onSubmit={handler}>
              <div className="row form-group m-0 my-2 p-0">
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1">Party</label>
                  <select
                    name="party"
                    onChange={(e) =>
                      setInfo({ ...info, party: e.target.value })
                    }
                    className="mx-2 p-lg-1 p-0 text-secondary input1"
                    id=""
                    required
                  >
                    <option value="">Select Party</option>
                    <option value="party1">Party1</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1">Bank Name</label>
                  <select
                    name="bank"
                    onChange={(e) => setInfo({ ...info, bank: e.target.value })}
                    className="mx-2 p-lg-1 p-0 text-secondary input1"
                    id=""
                    required
                  >
                    <option value="">Select Bank</option>
                    <option value="bank">Bank</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    required
                    onChange={(e) =>
                      setInfo({ ...info, address: e.target.value })
                    }
                    className="mx-2 p-lg-1 p-0 text-secondary input1"
                    id=""
                  ></input>
                </div>
              </div>
              <div className="row form-group m-0 my-2 p-0">
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1">IFSC Code</label>
                  <input
                    type="text"
                    name="ifsc"
                    required
                    onChange={(e) => setInfo({ ...info, ifsc: e.target.value })}
                    className="mx-2 p-lg-1 p-0 text-secondary input1"
                    id=""
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1">Account Number</label>
                  <input
                    type="text"
                    name="accno"
                    required
                    onChange={(e) =>
                      setInfo({ ...info, accno: e.target.value })
                    }
                    className="mx-2 p-lg-1 p-0 text-secondary input1"
                    id=""
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1">City</label>
                  <select
                    name="city"
                    onChange={(e) => setInfo({ ...info, city: e.target.value })}
                    className="mx-2 p-lg-1 p-0 text-secondary input1"
                    id=""
                    required
                  >
                    <option value="">Select City</option>
                    <option value="City">City</option>
                  </select>
                </div>
              </div>

              <div className="form-group my-2 p-0 ms-auto row">
                <div className="col-lg-3 col-md-4 col-sm-6 col-12 d-flex justify-content-between">
                  <button
                    type="submit"
                    className="btn btn-outline-dark px-4 py-2"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-warning px-4 py-2"
                    onClick={() =>
                      setInfo({
                        party: "",
                        bank: "",
                        address: "",
                        ifsc: "",
                        accno: "",
                        city: "",
                      })
                    }
                  >
                    Reset
                  </button>
                </div>
              </div>
            </form>

            <div className="row m-0 p-2 py-5">
              <table
                className="table table-hover table-bordered table-responsive"
                width="100%"
              >
                <thead>
                  <tr className="tr1">
                    <th>Party</th>
                    <th>Bank Name</th>
                    <th>Account No.</th>
                    <th>City</th>
                    <th>Address</th>
                    <th>IFSC Code</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {info.length !== 0 ? (
                    bankData.map((val, i) => {
                      return (
                        <tr key={i}>
                          <td>{val.party}</td>
                          <td>{val.banknm}</td>
                          <td>{val.accno}</td>
                          <td>{val.city}</td>
                          <td>{val.address}</td>
                          <td>{val.ifsccode}</td>
                          <td className="d-flex justify-content-around">
                            <Link
                              href={`/edit_bankinfo?id=${val.id}`}
                              className="text-decoration-none"
                            >
                              <i className="bi bi-pencil-square text-success fw-bold"></i>
                            </Link>
                            <i
                              className="bi bi-archive text-danger fw-bold"
                              onClick={() => deleteBank(val.id)}
                            ></i>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="7">No bank details Found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
