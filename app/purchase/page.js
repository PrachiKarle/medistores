"use client";

import { useState } from "react";
import axios from "axios";

export default function Purchase() {
  const [sale, setSale] = useState({
    prodNm: "",
    custNm: "",
    oDate: "",
    oQuant: "",
    delAdd: "",
    billNo: "",
    bDate: "",
    mrp: "",
    saleRate: "",
    payMeth: "",
    scheme: "",
    measure: "",
    tranpt: "",
  });

  const resetSales = () => {
    setSale({
      prodNm: "",
      custNm: "",
      oDate: "",
      oQuant: "",
      delAdd: "",
      billNo: "",
      bDate: "",
      mrp: "",
      saleRate: "",
      payMeth: "",
      scheme: "",
      measure: "",
      tranpt: "",
    });
  };

  const addSales = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/purchase", sale);
      if (res.status === 200) {
        alert("Purchase added successfully!");
        resetSales();
      }
    } catch (err) {
      console.error("Error adding purchase:", err);
      alert("Failed to add purchase");
    }
  };

  return (
    <>
      <div
        className="p-0 d-flex"
        style={{ width: "100%", backgroundColor: "#F2EDF3" }}
      >
        <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
        <div className="p-5" style={{ backgroundColor: "#F2EDF3" }}>
          <div className="row m-0 p-4" style={{ backgroundColor: "white" }}>
            <h5>Order Details</h5>

            <form method="POST">
              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Product Name</label>
                  <select
                    name="prod_name"
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                    onChange={(e) => {
                      setSale({ ...sale, prodNm: e.target.value });
                    }}
                    required
                  >
                    <option value=""></option>
                    <option value="">Select Product</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Customer Name</label>
                  <select
                    name="cust_name"
                    onChange={(e) => {
                      setSale({ ...sale, custNm: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary  input1"
                    id=""
                  >
                    <option value=""></option>
                    <option value="">Select Customer</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Order Date</label>
                  <input
                    type="date"
                    onChange={(e) => {
                      setSale({ ...sale, oDate: e.target.value });
                    }}
                    name="order_date"
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
              </div>

              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Order Quantity</label>
                  <input
                    type="number"
                    placeholder="Order Quantity"
                    name="order_date"
                    onChange={(e) => {
                      setSale({ ...sale, oQuant: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Delivery Address</label>
                  <input
                    type="text"
                    name="del_add"
                    onChange={(e) => {
                      setSale({ ...sale, delAdd: e.target.value });
                    }}
                    placeholder=" Delivery Address"
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Bill Number</label>
                  <input
                    type="number"
                    onChange={(e) => {
                      setSale({ ...sale, billNo: e.target.value });
                    }}
                    name="billno"
                    placeholder="Bill Number"
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
              </div>

              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Bill Date</label>
                  <input
                    type="date"
                    name="bill_date"
                    onChange={(e) => {
                      setSale({ ...sale, bDate: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Product MRP</label>
                  <input
                    type="text"
                    onChange={(e) => {
                      setSale({ ...sale, mrp: e.target.value });
                    }}
                    name="prodmrp"
                    placeholder=" Product MRP"
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Product Sale Rate</label>
                  <input
                    type="text"
                    name="salerate"
                    onChange={(e) => {
                      setSale({ ...sale, saleRate: e.target.value });
                    }}
                    placeholder="Product Sale Rate"
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  ></input>
                </div>
              </div>

              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Payment Method</label>
                  <select
                    name="paymeth"
                    onChange={(e) => {
                      setSale({ ...sale, payMeth: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  >
                    <option value="">Select Payment Method</option>
                    <option value="cash">By Cash</option>
                    <option value="checkque">By Checkque</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Select Scheme</label>
                  <select
                    name="scheme"
                    onChange={(e) => {
                      setSale({ ...sale, scheme: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  >
                    <option value="">Select Secheme</option>
                    <option value="scheme1">Scheme 1</option>
                    <option value="scheme2">Scheme 2</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Unit of Measures</label>
                  <select
                    name="order_date"
                    onChange={(e) => {
                      setSale({ ...sale, measure: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  >
                    <option value="">Select Unit of Measure</option>
                    <option value="no">Numbers</option>
                  </select>
                </div>
              </div>
              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Transportation</label>
                  <select
                    name="tran"
                    onChange={(e) => {
                      setSale({ ...sale, tranpt: e.target.value });
                    }}
                    className="mx-2 p-1 text-secondary input1"
                    id=""
                  >
                    <option value="">Select transpotation</option>
                  </select>
                </div>
              </div>

              <div className="form-group my-2 p-0 mx-0 d-flex">
                <button
                  type="button"
                  id="add1"
                  onClick={addSales}
                  className="btn btn-outline-dark px-4 py-2 mx-2"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={viewSales}
                  className="btn btn-outline-info px-4 py-2 mx-2"
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={resetSales}
                  className="btn btn-outline-warning px-4 py-2 mx-2"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
