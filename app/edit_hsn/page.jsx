"use client";

import axios from "axios";
import { useSearchParams,useRouter } from "next/navigation";

import { useEffect, useState } from "react";

export default function Page() {
  //fetchdata
  const [data, setData] = useState({ hsnCategory: "", hsnValue: "" });

  const router=useRouter();

  //id access
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  useEffect(() => {
    async function fetchdata() {
      var d = await axios.get(`/api/hsn/${id}`);
      const d1 = d.data;
      setData({
        hsnCategory: d1.hsnCategory,
        hsnValue: d1.hsnValue,
      });
    }
    fetchdata();
  }, []);

  //update
  const handler = async (e) => {
    try {
      if (confirm("Are you sure you want to update hsn details?")) {
        e.preventDefault();
        const response = await axios.put(`/api/hsn/${id}`, data);
        console.log(response.data.message);
        alert("HSN detail updated successfully!!");
        router.push("/HSN");
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      <div
        className="p-0 d-flex"
        style={{
          width: "100%",
          backgroundColor: "#F2EDF3",
          minHeight: "100vh",
        }}
      >
        <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
        <div
          className="p-md-5 p-2 container-fluid"
          style={{ backgroundColor: "#F2EDF3" }}
        >
          <div className="m-0 p-md-4 p-2" style={{ backgroundColor: "white" }}>
            <h5>Edit HSN Details</h5>

            <form onSubmit={handler}>
              <div className="row form-group m-0 p-0">
                <div className="col-md-5 col-12 my-md-0 my-3 d-flex justify-content-between">
                  <label className="label1">HSN Category</label>
                  <input
                    type="text"
                    value={data.hsnCategory}
                    onChange={(e) => {
                      setData({ ...data, hsnCategory: e.target.value });
                    }}
                    className="p-3 text-secondary input1"
                    name="hsncat"
                    placeholder="HSN Category"
                    required
                  />
                </div>
                <div className="col-md-5 col-12 my-md-0 my-3 d-flex justify-content-between">
                  <label className="label1">Value</label>
                  <input
                    type="text"
                    value={data.hsnValue}
                    onChange={(e) => {
                      setData({ ...data, hsnValue: e.target.value });
                    }}
                    className="p-3 text-secondary input1"
                    name="hsnval"
                    placeholder="Value"
                    required
                  />
                </div>
                <div className="col-md-2 col-12 text-center">
                  <button
                    type="submit"
                    className="btn btn-outline-dark px-4 py-2"
                  >
                    Update
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
