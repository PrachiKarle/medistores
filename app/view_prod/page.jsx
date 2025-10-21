"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      try {
        var d = await axios.get("/api/products");
        setData(d.data);
      } catch (err) {
        console.log(err.message);
      }
    }
    fetchdata();
  }, []);


   //delete transportdetails data
  const deleteProduct = async (id) => {
    if (confirm("Are you sure you want to delete this record?")) {
      try {
        const res = await axios.delete(`/api/product/${id}`);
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
        style={{
          width: "100%",
          backgroundColor: "#F2EDF3",
          minHeight: "100vh",
        }}
      >
        <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
        <div className="p-md-5 p-5" style={{ backgroundColor: "#F2EDF3" }}>
          <div className="m-0 p-0" style={{ backgroundColor: "white" }}>
            <div className="p-3 bg-primary row m-0">
              <h5 className="text-light col-md-6 col-12">Products List</h5>
              <div className="form-group d-flex align-items-center justify-content-center col-md-6 col-12 m-0 p-0">
                <input
                  type="search"
                  className="input1 p-3"
                  style={{ width: "100%" }}
                  placeholder="Search by customer name"
                  required
                />
                <button className="btn" style={{ backgroundColor: "#3E5985" }}>
                  <i className="bi bi-search text-light"></i>
                </button>
              </div>
            </div>

            <div className="p-3">
              <table
                className="table table-bordered table-hover table-responsive"
                width="100%"
              >
                <thead>
                  <tr>
                    <th>Product Name </th>
                    <th>Description </th>
                    <th>Scientific Name </th>
                    <th>Batch Number </th>
                    <th>MRP </th>
                    <th>Sell Rate </th>
                    <th>Manufacturer </th>
                    <th>Manufacture Date </th>
                    <th>Expiry Date </th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((val) => {
                    return (
                      <tr key={val.id}>
                        <td>{val.productName}</td>
                        <td>{val.description}</td>
                        <td>{val.scientificName}</td>
                        <td>{val.batchNumber}</td>
                        <td>{val.mrp}</td>
                        <td>{val.sellRate}</td>
                        <td>{val.manufacturer}</td>
                        <td>{new Date(val.manufactureDate).toDateString()}</td>
                        <td>{new Date(val.expiryDate).toDateString()}</td>
                        <td className="d-flex justify-content-around">
                            <Link
                              href={`/edit_prod?id=${val.id}`}
                              className="text-decoration-none"
                            >
                              <i className="bi bi-pencil-square text-success fw-bold"></i>
                            </Link>
                            <i
                              className="bi bi-archive text-danger fw-bold"
                              onClick={() => deleteProduct(val.id)}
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
    </>
  );
}
