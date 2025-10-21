"use client";
import axios from "axios";
import { useState } from "react";
import Link from "next/link";

export default function Sales() {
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
      const res = await axios.post("http://localhost:3000/api/sales", sale);
      console.log(res.data);
      alert("Sales record added successfully!");
      resetSales();
    } catch (err) {
      console.error(err);
      alert("Failed to add sales record");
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
        <div className="p-5" style={{ backgroundColor: "#F2EDF3" }}>
          <div className="row m-0 p-4" style={{ backgroundColor: "white" }}>
            <h5>Order Details</h5>

            <form onSubmit={addSales}>
              <div className="form-group my-2 row">
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1 ms-2">Product Name</label>
                  <select value={sale.prodNm}
                    name="prod_name"
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    onChange={(e) => {
                      setSale({ ...sale, prodNm: e.target.value });
                    }}
                    required
                  >
                    <option value=""></option>
                    <option value="sel">Select Product</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-md-2 p-0 d-flex justify-content-between">
                  <label className="my-1 label1">Customer Name</label>
                  <select
                    name="cust_name" value={sale.custNm}
                    onChange={(e) => {
                      setSale({ ...sale, custNm: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary  input1"
                    id=""
                    required
                  >
                    <option value=""></option>
                    <option value="sel">Select Customer</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Order Date</label>
                  <input
                    type="date" 
                    onChange={(e) => {
                      setSale({ ...sale, oDate: e.target.value });
                    }}
                    name="order_date"
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
              </div>

              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Order Quantity</label>
                  <input
                    type="number"
                    placeholder="Order Quantity"
                    name="order_date"
                    onChange={(e) => {
                      setSale({ ...sale, oQuant: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Delivery Address</label>
                  <input
                    type="text"
                    name="del_add"
                    onChange={(e) => {
                      setSale({ ...sale, delAdd: e.target.value });
                    }}
                    placeholder=" Delivery Address"
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Bill Number</label>
                  <input
                    type="number"
                    onChange={(e) => {
                      setSale({ ...sale, billNo: e.target.value });
                    }}
                    name="billno"
                    placeholder="Bill Number"
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
              </div>

              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Bill Date</label>
                  <input
                    type="date"
                    name="bill_date"
                    onChange={(e) => {
                      setSale({ ...sale, bDate: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Product MRP</label>
                  <input
                    type="text"
                    onChange={(e) => {
                      setSale({ ...sale, mrp: e.target.value });
                    }}
                    name="prodmrp"
                    placeholder=" Product MRP"
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Product Sale Rate</label>
                  <input
                    type="text"
                    name="salerate"
                    onChange={(e) => {
                      setSale({ ...sale, saleRate: e.target.value });
                    }}
                    placeholder="Product Sale Rate"
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  ></input>
                </div>
              </div>

              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Payment Method</label>
                  <select
                    name="paymeth" value={sale.payMeth}
                    onChange={(e) => {
                      setSale({ ...sale, payMeth: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  >
                    <option value="">Select Payment Method</option>
                    <option value="cash">By Cash</option>
                    <option value="checkque">By Checkque</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Select Scheme</label>
                  <select
                    name="scheme" value={sale.scheme}
                    onChange={(e) => {
                      setSale({ ...sale, scheme: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  >
                    <option value="">Select Secheme</option>
                    <option value="scheme1">Scheme 1</option>
                    <option value="scheme2">Scheme 2</option>
                  </select>
                </div>
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Unit of Measures</label>
                  <select
                    name="order_date" value={sale.measure}
                    onChange={(e) => {
                      setSale({ ...sale, measure: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  >
                    <option value="">Select Unit of Measure</option>
                    <option value="no">Numbers</option>
                  </select>
                </div>
              </div>
              <div className="form-group my-2 row p-0 mx-0">
                <div className="col-lg-4 col-md-6 col-12 p-2 d-flex justify-content-between">
                  <label className="my-1 label1">Transportation</label>
                  <select
                    name="tran" value={sale.tranpt}
                    onChange={(e) => {
                      setSale({ ...sale, tranpt: e.target.value });
                    }}
                    className="mx-2 p-lg-1 p-0 form-control text-secondary input1"
                    id=""
                    required
                  >
                    <option value=""></option>
                    <option value="sel">Select transpotation</option>
                  </select>
                </div>
              </div>

              <div className="form-group my-2 p-0 mx-0 d-flex">
                <button
                  type="submit"
                  id="add1"
                  className="btn btn-outline-dark px-4 py-2 mx-2"
                >
                  Add
                </button>
                <Link
                  href="/view_sales"
                  className="btn btn-outline-info px-4 py-2 mx-2"
                >
                  View
                </Link>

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
