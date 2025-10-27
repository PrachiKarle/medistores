"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Page() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch products data
  useEffect(() => {
    async function fetchdata() {
      try {
        const res = await axios.get("/api/products");
        setData(res.data);
      } catch (err) {
        console.log("Error fetching products:", err.message);
      }
    }
    fetchdata();
  }, []);

  // Delete product
  const deleteProduct = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await axios.delete(`/api/products/${id}`);
        alert(res.data.message);
        window.location.reload();
      } catch (error) {
        console.log("Delete failed:", error.response?.data || error.message);
      }
    }
  };

  const filterData = () => {
    setData(
      data.filter((val, id) => {
        return val.productName === search;
      })
    );
  };
  return (
    <div
      className="row p-0"
      style={{
        width: "100%",
        backgroundColor: "#F2EDF3",
        minHeight: "100vh",
      }}
    >
      <div className="col-lg-2 d-lg-block d-none "></div>

      <div
        className="col-lg-10 col-12 p-3 py-5"
        style={{ backgroundColor: "#F2EDF3" }}
      >
        <div className="row m-0 p-0" style={{ backgroundColor: "white" }}>
          {/* Header */}
          <div className="p-3 bg-primary row m-0">
            <h5 className="text-light col-md-6 col-12">Product Details</h5>
            <div className="form-group d-flex align-items-center justify-content-center col-md-6 col-12 m-0 p-0">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input1 p-3"
                style={{ width: "100%" }}
                placeholder="Search by Product Name"
              />
              <button
                className="btn"
                onClick={filterData}
                style={{ backgroundColor: "#3E5985" }}
              >
                <i className="bi bi-search text-light"></i>
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="p-3 table-responsive">
            <table className="table table-bordered table-hover text-center">
              <thead>
                <tr className="tr1">
                  <th>Product Name</th>
                  <th>Description</th>
                  <th>Scientific Name</th>
                  <th>Batch Number</th>
                  <th>MRP</th>
                  <th>Sell Rate</th>
                  <th>Manufacturer</th>
                  <th>Manufacture Date</th>
                  <th>Expiry Date</th>
                  <th>Drug Content</th>
                  <th>Packing Description</th>
                  <th>Replacement</th>
                  <th>Discount Allow</th>
                  <th>DPCO Product</th>
                  <th>Available Quantity</th>
                  <th>Min Quantity</th>
                  <th>Max Quantity</th>
                  <th>Drug Group</th>
                  <th>Unit</th>
                  <th>Category ID</th>
                  <th>Calc</th>
                  <th>MR Method</th>
                  <th>HSN</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data.length > 0 ? (
                  data.map((val) => (
                    <tr key={val.id}>
                      <td>{val.productName}</td>
                      <td>{val.description}</td>
                      <td>{val.scientificName}</td>
                      <td>{val.batchNumber}</td>
                      <td>{val.mrp}</td>
                      <td>{val.sellRate}</td>
                      <td>{val.manufacturer}</td>
                      <td>{val.manufactureDate}</td>
                      <td>{val.expiryDate}</td>
                      <td>{val.drugContent}</td>
                      <td>{val.packingDescription}</td>
                      <td>{val.replacement}</td>
                      <td>{val.discountAllow}</td>
                      <td>{val.dpcoProduct}</td>
                      <td>{val.availableQuantity}</td>
                      <td>{val.minQuantity}</td>
                      <td>{val.maxQuantity}</td>
                      <td>{val.drugGroup}</td>
                      <td>{val.unit}</td>
                      <td>{val.categoryId}</td>
                      <td>{val.calc}</td>
                      <td>{val.mrmethod}</td>
                      <td>{val.hsn}</td>

                      <td className="d-flex justify-content-between">
                        <Link href={`/edit_prod?id=${val.id}`}>
                          {" "}
                          <i className="bi bi-pencil-square text-success fw-bold"></i>
                        </Link>
                        <i
                          className="bi bi-trash text-danger fw-bold"
                          onClick={() => deleteProduct(val.id)}
                        ></i>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="25">No records found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
