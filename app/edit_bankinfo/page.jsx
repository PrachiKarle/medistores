"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";

export default function EditBankInfo() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [bankInfo, setBankInfo] = useState({
    party: "",
    banknm: "",
    address: "",
    ifsccode: "",
    accno: "",
    city: "",
  });

  // Fetch the existing bank data
  useEffect(() => {
    if (id) {
      const fetchBank = async () => {
        try {
          const res = await axios.get(`/api/bank/${id}`);
          setBankInfo(res.data[0]); // assuming API returns an array
        } catch (error) {
          console.error("Error fetching bank info:", error);
        }
      };
      fetchBank();
    }
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBankInfo({ ...bankInfo, [name]: value });
  };

  // Handle form submit (PUT request)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`/api/bank/${id}`, bankInfo);
      alert(res.data.message);
      router.push("/bankinfo"); // redirect back after update
    } catch (error) {
      console.error("Update failed:", error.response?.data || error.message);
    }
  };

  return (
    <div
      className="p-5 d-flex align-items-center"
      style={{ width: "100%", backgroundColor: "#F2EDF3",minHeight:"100vh" }}
    >
      <div className="d-lg-block d-none" style={{ width: "20%" }}></div>
      <div className="container-fluid m-0 p-5" style={{ backgroundColor: "white" }}>
        <h5 className="my-2">Edit Bank Details</h5>

        <form onSubmit={handleSubmit}>
          <div className="row form-group m-0 my-2 p-0">
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label className="my-1">Party</label>
              <select
                name="party"
                value={bankInfo.party}
                onChange={handleChange}
                className="mx-2 p-lg-1 p-0 text-secondary input1"
                required
              >
                <option value="">select party</option>
                <option value="party1">party1</option>
                <option value="party2">party2</option>
              </select>
            </div>
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label className="my-1">Bank Name</label>
              <select
                name="bank"
                value={bankInfo.banknm}
                onChange={handleChange}
                className="mx-2 p-lg-1 p-0 text-secondary input1"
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
                value={bankInfo.address}
                onChange={handleChange}
                className="mx-2 p-lg-1 p-0 text-secondary input1"
                required
              />
            </div>
          </div>

          <div className="row form-group m-0 my-2 p-0">
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label className="my-1">IFSC Code</label>
              <input
                type="text"
                name="ifsccode"
                value={bankInfo.ifsccode}
                onChange={handleChange}
                className="mx-2 p-lg-1 p-0 text-secondary input1"
                required
              />
            </div>
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label className="my-1">Account Number</label>
              <input
                type="text"
                name="accno"
                value={bankInfo.accno}
                onChange={handleChange}
                className="mx-2 p-lg-1 p-0 text-secondary input1"
                required
              />
            </div>
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label className="my-1">City</label>
              <select
                name="city"
                value={bankInfo.city}
                onChange={handleChange}
                className="mx-2 p-lg-1 p-0 text-secondary input1"
                required
              >
                <option value="">Select City</option>
                <option value="City">City</option>
              </select>
            </div>
          </div>

          <div className="form-group my-2 p-0 ms-auto row">
            <div className="col-lg-3 col-md-4 col-sm-6 col-12 d-flex justify-content-between">
              <button type="submit" className="btn btn-outline-dark px-4 py-2">
                Update
              </button>
              <button
                type="button"
                className="btn btn-outline-warning px-4 py-2"
                onClick={() => router.push("/bankinfo")}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
