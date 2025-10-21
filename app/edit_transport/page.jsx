"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";

export default function EditBankInfo() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [details, setDetails] = useState({
    city: "",
    transportNm: "",
    address: "",
    transportType: "",
  });

  // Fetch the existing bank data
  useEffect(() => {
    if (id) {
      const fetchBank = async () => {
        try {
          const res = await axios.get(`/api/transport/${id}`);
          setDetails(res.data[0]); // assuming API returns an array
        } catch (error) {
          console.error("Error fetching bank info:", error);
        }
      };
      fetchBank();
    }
  }, []);


  // Handle form submit (PUT request)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`/api/transport/${id}`, details);
      alert(res.data.message);
      router.push("/transport"); // redirect back after update
    } catch (error) {
      console.error("Update failed:", error.response?.data || error.message);
    }
  };

  return (
    <div
      className="p-lg-5 p-2 d-flex align-items-center"
      style={{ width: "100%", backgroundColor: "#F2EDF3",minHeight:"100vh" }}
    >
      <div className="d-lg-block d-none" style={{ width: "20%" }}></div>
      <div className="container-fluid m-0 p-5" style={{ backgroundColor: "white",height:"50%" }}>
        <h5 className="my-2">Edit Bank Details</h5>

        <form onSubmit={handleSubmit}>
          <div className="row form-group m-0 my-2 p-0">
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label>City</label>
              <select
                className="text-secondary input1"
                name="city"
                value={details.city}
                onChange={(e) =>
                  setDetails({ ...details, city: e.target.value })
                }
              >
                <option value=""></option>
                <option value="select">Select City</option>
              </select>
            </div>
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label>Transport Name</label>
              <input
                className="p-2 text-secondary input1"
                type="text"
                name="transportNm"
                value={details.transportNm}
                onChange={(e) =>
                  setDetails({ ...details, transportNm: e.target.value })
                }
                placeholder="Transport Name"
              />
            </div>
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label>Address</label>
              <input
                className="p-2 text-secondary input1"
                type="text"
                name="address"
                value={details.address}
                onChange={(e) =>
                  setDetails({ ...details, address: e.target.value })
                }
                placeholder="Address"
              />
            </div>
          </div>

          <div className="row form-group m-0 my-2 p-0">
            <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
              <label>Transport Type</label>
              <input
                className="p-2 text-secondary input1"
                type="text"
                value={details.transportType}
                name="transportType"
                onChange={(e) =>
                  setDetails({ ...details, transportType: e.target.value })
                }
                placeholder="Transport Type"
              />
            </div>
          </div>

          <div className="form-group my-2 p-0 ms-auto row">
            <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-between">
              <button type="submit" className="btn btn-outline-dark px-4 py-2">
                Update
              </button>
              <button
                type="button"
                className="btn btn-outline-warning px-4 py-2"
                onClick={() => router.push("/transport")}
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
