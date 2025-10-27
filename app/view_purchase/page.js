"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Page() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  //fetch all purchase data
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get("/api/purchase");
        setData(res.data);
      } catch (err) {
        alert("Error:", err.message);
      }
    }
    fetchData();
  }, []);

  //filter data
  const filterdata = () => {
    setData(
      data.filter((val) => {
        return val.productName == search;
      })
    );
  };

  const deleteSales = async (id) => {
    try {
      if (confirm("Are you sure you want to delete sale record")) {
        const res = await axios.delete(`/api/purchase/${id}`);
        alert(res.data.message);
        window.location.reload();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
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
              <h5 className="text-light col-md-6 col-12">Purchase Details</h5>
              <div className="form-group d-flex align-items-center justify-content-center col-md-6 col-12 m-0 p-0">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input1 p-3"
                  style={{ width: "100%" }}
                  placeholder="Search by Product name"
                />
                <button
                  className="btn"
                  onClick={filterdata}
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
                    <th>Customer Name</th>
                    <th>Order Date</th>
                    <th>Order Quantity</th>
                    <th>Delivery Address</th>
                    <th>Bill Number</th>
                    <th>Bill Date</th>
                    <th>Product MRP</th>
                    <th>Product Sale Rate</th>

                    <th>Payment Method</th>
                    <th>Scheme</th>
                    <th>Unit of Measure</th>
                    <th>Transportion</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((val) => (
                      <tr key={val.id}>
                        <td>{val.productName}</td>
                        <td>{val.customerName}</td>
                        <td>{new Date(val.orderDate).toLocaleDateString()}</td>
                        <td>{val.orderQuantity}</td>
                        <td>{val.deliveryAddress}</td>
                        <td>{val.billNumber}</td>
                        <td>{new Date(val.billDate).toLocaleDateString()}</td>
                        <td>{val.productMRP}</td>
                        <td>{val.productSaleRate}</td>

                        <td>{val.paymentMethod}</td>
                        <td>{val.scheme}</td>
                        <td>{val.unitOfMeasure}</td>
                        <td>{val.transportion}</td>
                        <td className="d-flex justify-content-around">
                          <Link href={`/edit_purchase?id=${val.id}`}>
                            <i className="bi bi-pencil-square text-success fw-bold"></i>
                          </Link>
                          <i
                            className="bi bi-trash text-danger fw-bold"
                            onClick={() => deleteSales(val.id)}
                          ></i>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="17">No records found</td>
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
