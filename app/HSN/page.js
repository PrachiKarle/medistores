"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HSN() {
  const [data, setData] = useState({ hsncat: "", hsnval: "" });
  const [hsnList, setHsnList] = useState([]);

  const [search,setSearch]=useState("");

  //  Fetch HSN data
  useEffect(() => {
    fetchHsn();
  }, []);

  const fetchHsn = async () => {
    try {
      const res = await axios.get("/api/hsn");
      setHsnList(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  //  Handle form submission
  const handler = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/hsn", data);
      alert("HSN added successfully!");
      fetchHsn();
      window.location.reload();
    } catch (err) {
      console.error("Post error:", err);
      alert("Failed to add HSN");
    }
  };

  //delete hsn
  const deleteHSN = async (id) => {
    try {
      await axios.delete(`/api/hsn?id=${id}`);
      alert("HSN deleted successfully!");
      fetchHsn();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete HSN");
    }
  };


  //filter by hsn category
  const filterdata=()=>{
    setHsnList(hsnList.filter((val)=>{return val.hsnCategory==search}));
  }
  return (
    <div
      className="p-0 d-flex"
      style={{ width: "100%", backgroundColor: "#F2EDF3", minHeight: "100vh" }}
    >
      <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
      <div
        className="p-md-5 p-2 container-fluid"
        style={{ backgroundColor: "#F2EDF3" }}
      >
        <div className="m-0 p-md-4 p-2" style={{ backgroundColor: "white" }}>
          <h5>HSN Details</h5>

          <form onSubmit={handler}>
            <div className="row form-group m-0 p-0">
              <div className="col-md-5 col-12 my-md-0 my-3 d-flex justify-content-between">
                <label className="label1">HSN Category</label>
                <input
                  type="text"
                  onChange={(e) => {
                    setData({ ...data, hsncat: e.target.value });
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
                  onChange={(e) => {
                    setData({ ...data, hsnval: e.target.value });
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
                  Add
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="m-0 py-5 row">
          <div className="col-12 m-0 p-0 bg-light">
            <div className="row m-0 p-0 bg-primary">
              <div className="col-md-6 col-12 p-2 px-4 text-light d-flex align-items-center">
                <h6>HSN Details List</h6>
              </div>
              <div className="col-md-6 col-12 p-2 d-flex">
                <input
                  type="search" 
                  name="category" onChange={(e)=>setSearch(e.target.value)}
                  className="form-control text-secondary"
                  placeholder="Search By HSN Category"
                />
                
                <button type="button" onClick={filterdata} className="btn btn-secondary"><i className="bi bi-search"></i></button>
                
              </div>
            </div>

            {/* display hsn details */}

            <div className="row m-0 p-3">
              <table className="table table-bordered table-hover table-responsive">
                <thead>
                  <tr className="tr1">
                    <th>HSN Category</th>
                    <th>Values</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {hsnList.length > 0 ? (
                    hsnList.map((item) => (
                      <tr key={item.id}>
                        <td>{item.hsnCategory}</td>
                        <td>{item.hsnValue}</td>

                        <td className="text-center d-flex justify-content-around">
                          <Link href={`/edit_hsn?id=${item.id}`}>
                            {" "}
                            <i className="bi bi-pencil-square text-success fw-bold"></i>
                          </Link>
                          <i
                            className="bi bi-archive text-danger fw-bold"
                            onClick={() => deleteHSN(item.id)}
                          ></i>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center text-muted">
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
