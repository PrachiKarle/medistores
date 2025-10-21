"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";

export default function Products() {
  const [prodData, setProd] = useState({
    prodNm: "",
    desc: "",
    sciNm: "",
    batchno: "",
    mrp: "",
    sellrate: "",
    manufacturer: "",
    manudate: "",
    expdate: "",
    drugcontent: "",
    packdesc: "",
    replace: "",
    discount: "",
    dpprod: "",
    quant: "",
    maxquant: "",
    minquant: "",
    drug: "",
    unit: "",
    catid: "",
    calc: "",
    srmethod: "",
    hsn: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProd({ ...prodData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/products", prodData);
      console.log(prodData);
      alert("Product added successfully!");
      // setProd({
      //   prodNm: "",
      //   desc: "",
      //   sciNm: "",
      //   batchno: "",
      //   mrp: "",
      //   sellrate: "",
      //   manufacturer: "",
      //   manudate: "",
      //   expdate: "",
      //   drugcontent: "",
      //   packdesc: "",
      //   replace: "",
      //   discount: "",
      //   dpprod: "",
      //   quant: "",
      //   maxquant: "",
      //   minquant: "",
      //   drug: "",
      //   unit: "",
      //   catid: "",
      //   calc: "",
      //   srmethod: "",
      //   hsn: "",
      // });
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Failed to add product.");
    }
  };

  const handleReset = () => {
    setProd({
      prodNm: "",
      desc: "",
      sciNm: "",
      batchno: "",
      mrp: "",
      sellrate: "",
      manufacturer: "",
      manudate: "",
      expdate: "",
      drugcontent: "",
      packdesc: "",
      replace: "",
      discount: "",
      dpprod: "",
      quant: "",
      maxquant: "",
      minquant: "",
      drug: "",
      unit: "",
      catid: "",
      hsn: "",
    });
  };

  return (
    <>
      <div
        className="p-0 d-flex"
        style={{ width: "100%", backgroundColor: "#F2EDF3" }}
      >
        <div className="d-lg-block d-none" style={{ width: "60%" }}></div>
        <div className="p-5" style={{ backgroundColor: "#F2EDF3" }}>
          <div className="row m-0 p-4" style={{ backgroundColor: "white" }}>
            <h5>New Products</h5>

            <form onSubmit={handleSubmit}>
              <div className="row m-0 p-0 form-group my-2">
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Product Name</label>
                  <input
                    type="text"
                    name="prodNm"
                    onChange={handleChange}
                    placeholder="Product Name"
                    className="p-2 text-secondary input1"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Description</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="desc"
                    className="p-2 text-secondary input1"
                    placeholder="Description"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Scientific Name</label>
                  <input
                    type="text"
                    name="sciNm"
                    onChange={handleChange}
                    placeholder="Scientific Name"
                    className="p-2 text-secondary input1"
                  />
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Batch Number</label>
                  <input
                    type="text"
                    name="batchno"
                    onChange={handleChange}
                    className="p-2 text-secondary input1"
                    placeholder="Batch Number"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>MRP</label>
                  <input
                    type="text"
                    name="mrp"
                    onChange={handleChange}
                    className="p-2 text-secondary input1"
                    placeholder="MRP"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Sell Rate</label>
                  <input
                    type="text"
                    name="sellrate"
                    onChange={handleChange}
                    className="p-2 text-secondary input1"
                    placeholder="Sell Rate"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Manufacturer</label>
                  <input
                    type="text"
                    className="p-2 text-secondary input1"
                    name="manufacturer"
                    onChange={handleChange}
                    placeholder="Manufacturer"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Manufacture Date</label>
                  <input
                    type="date"
                    className="p-2 text-secondary input1"
                    name="manudate"
                    onChange={handleChange}
                    placeholder="Manufacture Date"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expdate"
                    onChange={handleChange}
                    className="p-2 text-secondary input1"
                    placeholder="Expiry Date"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Drug Content</label>
                  <input
                    type="text"
                    className="p-2 text-secondary input1"
                    name="drugcontent"
                    onChange={handleChange}
                    placeholder="Drug Content"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Packing Description</label>
                  <input
                    type="text"
                    className="p-2 text-secondary input1"
                    name="packdesc"
                    onChange={handleChange}
                    placeholder="Packing Description"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Replacement</label>
                  <div style={{ width: "65%" }}>
                    <input
                      type="radio"
                      value="Yes"
                      onChange={handleChange}
                      name="replace"
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      name="replace"
                      value="No"
                      onChange={handleChange}
                    />{" "}
                    No
                  </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Discount Allow</label>
                  <div style={{ width: "65%" }}>
                    <input
                      type="radio"
                      value="Yes"
                      name="discount"
                      onChange={handleChange}
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      name="discount"
                      value="No"
                      onChange={handleChange}
                    />{" "}
                    No
                  </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Dpco Product</label>
                  <div style={{ width: "65%" }}>
                    <input
                      type="radio"
                      name="dpprod"
                      value="Yes"
                      onChange={handleChange}
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      value="No"
                      name="dpprod"
                      onChange={handleChange}
                    />{" "}
                    No
                  </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Available Quantity</label>
                  <input
                    type="text"
                    name="quant"
                    onChange={handleChange}
                    className="p-2 text-secondary input1"
                    placeholder="Available Quantity"
                  />
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Max Quantity</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="maxquant"
                    className="p-2 text-secondary input1"
                    placeholder="Max Sales Quantity"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Min Quantity</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="minquant"
                    className="p-2 text-secondary input1"
                    placeholder="Min Sales Quantity"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Drug Group</label>
                  <select
                    name="drug"
                    onChange={handleChange}
                    id=""
                    className="p-1 text-secondary input1"
                  >
                    <option value=""></option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Unit</label>
                  <select
                    name="unit"
                    onChange={handleChange}
                    id=""
                    className="p-1 text-secondary input1"
                  >
                    <option value=""></option>
                    <option value="0">0</option>
                    <option value="2">2</option>
                  </select>
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Category Id</label>
                  <select
                    name="catid"
                    onChange={handleChange}
                    id=""
                    className="p-1 text-secondary input1"
                  >
                    <option value=""></option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Calculate</label>
                  <select
                    name="calc"
                    onChange={handleChange}
                    id=""
                    className="p-1 text-secondary input1"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Sale Rate Method</label>
                  <select
                    name="srmethod"
                    onChange={handleChange}
                    className="p-1 text-secondary input1"
                  >
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>HSN</label>
                  <select
                    name="hsn"
                    onChange={handleChange}
                    id=""
                    className="p-1 text-secondary input1"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
              </div>
              <div className="row m-0 p-0 form-group my-2 d-flex justify-content-center align-items-center">
                <div className="col-lg-4 col-sm-6 col-12">
                  <div className="row m-0 p-0">
                    <div className="col-md-4 col-sm-6 col-12 p-3 m-sm-0 m-auto">
                      <button
                        type="submit"
                        className="btn btn-outline-dark px-4 py-2"
                      >
                        Add
                      </button>
                    </div>
                    <div className="col-md-4 col-sm-6 col-12 p-3 m-sm-0 m-auto">
                      <Link href="/view_prod">
                        <button
                          type="button"
                          className="btn btn-outline-info px-4 py-2"
                        >
                          View
                        </button>
                      </Link>
                    </div>
                    <div className="col-md-4 col-sm-6 col-12 p-3 m-sm-0 m-auto">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn btn-outline-warning px-4 py-2"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
