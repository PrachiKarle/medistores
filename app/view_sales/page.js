"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get("/api/sales"); // your API endpoint
        setData(res.data);
      } catch (err) {
        console.log("Error:", err.message);
      }
    }
    fetchData();
  }, []);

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
              <h5 className="text-light col-md-6 col-12">Sales Details</h5>
              <div className="form-group d-flex align-items-center justify-content-center col-md-6 col-12 m-0 p-0">
                <input
                  type="search"
                  value={search}
                  className="input1 p-3"
                  style={{ width: "100%" }}
                  placeholder="Search by Product name"
                />
                <button className="btn" style={{ backgroundColor: "#3E5985" }}>
                  <i className="bi bi-search text-light"></i>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="p-3 table-responsive">
              <table className="table table-bordered table-hover text-center">
                <thead >
                  <tr className="tr1">
                    <th>ID</th>
                    <th>Product Name</th>
                    <th>Customer Name</th>
                    <th>Order Date</th>
                    <th>Order Quantity</th>
                    <th>Delivery Address</th>
                    <th>Bill Number</th>
                    <th>Bill Date</th>
                    <th>Product MRP</th>
                    <th>Product Sale Rate</th>
                    <th>GST Amount</th>
                    <th>Discount Amount</th>
                    <th>Total Amount</th>
                    <th>Payment Method</th>
                    <th>Scheme</th>
                    <th>Unit of Measure</th>
                    <th>Transport ID</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((val) => (
                      <tr key={val.id}>
                        <td>{val.id}</td>
                        <td>{val.productName}</td>
                        <td>{val.customerName}</td>
                        <td>{val.orderDate}</td>
                        <td>{val.orderQuantity}</td>
                        <td>{val.deliveryAddress}</td>
                        <td>{val.billNumber}</td>
                        <td>{val.billDate}</td>
                        <td>{val.productMRP}</td>
                        <td>{val.productSaleRate}</td>
                        <td>{val.gstAmount}</td>
                        <td>{val.discountAmount}</td>
                        <td>{val.totalAmount}</td>
                        <td>{val.paymentMethod}</td>
                        <td>{val.scheme}</td>
                        <td>{val.unitOfMeasure}</td>
                        <td>{val.transportId}</td>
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
