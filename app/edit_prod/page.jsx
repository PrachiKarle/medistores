"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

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

  useEffect(() => {
    async function fetchdata() {
      try {
        let d1 = await axios.get(`/api/products/${id}`);
        let d = d1.data[0];
        setProd({
          prodNm: d.productName || "",
          desc: d.description || "",
          sciNm: d.scientificName || "",
          batchno: d.batchNumber || "",
          mrp: d.mrp || "",
          sellrate: d.sellRate || "",
          manufacturer: d.manufacturer || "",
          manudate: d.manufactureDate ? d.manufactureDate.split("T")[0] : "",
          expdate: d.expiryDate ? d.expiryDate.split("T")[0] : "",
          drugcontent: d.drugContent || "",
          packdesc: d.packingDescription || "",
          replace: d.replacement || "",
          discount: d.discountAllow || "",
          dpprod: d.dpcoProduct || "",
          quant: d.availableQuantity || "",
          minquant: d.minQuantity || "",
          maxquant: d.maxQuantity || "",
          drug: d.drugGroup || "",
          unit: d.unit || "",
          catid: d.categoryId || "",
          calc: d.calc || "",
          srmethod: d.mrmethod || "",
          hsn: d.hsn || "",
        });
      } catch (err) {
        console.log(err.message);
      }
    }
    fetchdata();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProd({ ...prodData, [name]: value });
  };

  const handleSubmit = (e) => {
    if (confirm("Are you sure you want to update this product?")) {
      try {
        e.preventDefault();
        axios.put(`/api/products/${id}`,prodData);
        alert("Product details updated!!");
        router.push("/view_prod");
      } catch (err) {
        console.log(err.message);
      }
    } else {
      router.push("/products");
    }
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
            <h5>Edit Product</h5>

            <form onSubmit={handleSubmit}>
              <div className="row m-0 p-0 form-group my-2">
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Product Name</label>
                  <input
                    type="text"
                    name="prodNm"
                    value={prodData.prodNm}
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
                    value={prodData.desc}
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
                    value={prodData.sciNm}
                    placeholder="Scientific Name"
                    className="p-2 text-secondary input1"
                  />
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Batch Number</label>
                  <input
                    type="text"
                    name="batchno"
                    value={prodData.batchno}
                    onChange={handleChange}
                    className="p-2 text-secondary input1"
                    placeholder="Batch Number"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>MRP</label>
                  <input
                    type="text"
                    value={prodData.mrp}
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
                    value={prodData.sellrate}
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
                    value={prodData.manufacturer}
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
                    value={prodData.manudate}
                    onChange={handleChange}
                    placeholder="Manufacture Date"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expdate"
                    value={prodData.expdate}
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
                    value={prodData.drugcontent}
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
                    value={prodData.packdesc}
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
                      checked={prodData.replace == "Yes"}
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      name="replace"
                      className="mx-2"
                      value="No"
                      checked={prodData.replace == "No"}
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
                      checked={prodData.discount == "Yes"}
                      onChange={handleChange}
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      name="discount"
                      className="mx-2"
                      value="No"
                      checked={prodData.discount == "No"}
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
                      checked={prodData.dpprod == "Yes"}
                      onChange={handleChange}
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      className="mx-2"
                      value="No"
                      checked={prodData.dpprod == "No"}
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
                    value={prodData.quant}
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
                    value={prodData.maxquant}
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
                    value={prodData.minquant}
                    className="p-2 text-secondary input1"
                    placeholder="Min Sales Quantity"
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Drug Group</label>
                  <select
                    name="drug"
                    value={prodData.drug}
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
                    value={prodData.unit}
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
                    value={prodData.catid}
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
                    value={prodData.calc}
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
                    value={prodData.srmethod}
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
                    value={prodData.hsn}
                    className="p-1 text-secondary input1"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
              </div>

              <div className="col-md-4 col-sm-6 col-12 p-3">
                <button
                  type="submit"
                  className="btn btn-outline-dark px-4 py-2 m-auto"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
