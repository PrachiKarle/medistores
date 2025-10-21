"use client";
import { useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Party() {
  const [checked, setCheck] = useState(false);

  const [party, setParty] = useState({
    firmnm: "",
    firstnm: "",
    midnm: "",
    lastnm: "",
    email: "",
    faxno: "",
    phoneno: "",
    licno: "",
    expdate: "",
    gstno: "",
    foodlic: "",
    pan: "",
    adrs: "",
    scheme: "",
    disc: "",
    aparty: "",
    custTp: "",
    city: "",
    openBal: "",
    closeBal: "",
  });

  //  Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setParty({ ...party, [name]: value });
  };

  //  Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(party);
    try {
      await axios.post("/api/party", party);
      alert("Party details added successfully!");
      window.location.reload();
    } catch (error) {
      console.error("Error adding party details:", error);
      alert("Failed to add details.");
    }
  };

  //  Reset button
  const handleReset = () => {
    setParty({
      firmnm: "",
      firstnm: "",
      midnm: "",
      lastnm: "",
      email: "",
      faxno: "",
      phoneno: "",
      licno: "",
      expdate: "",
      gstno: "",
      foodlic: "",
      pan: "",
      adrs: "",
      scheme: "",
      disc: "",
      aparty: "",
      custTp: "",
      city: "",
      openBal: "",
      closeBal: "",
    });
  };
  return (
    <>
      <div
        className="p-0 d-flex"
        style={{ width: "100%", backgroundColor: "#F2EDF3" }}
      >
        <div className="d-lg-block d-none" style={{ width: "15%" }}></div>
        <div
          className="p-5 container-fluid"
          style={{ backgroundColor: "#F2EDF3" }}
        >
          <div className="m-0 p-4" style={{ backgroundColor: "white" }}>
            <h5>Party Details</h5>

            <form onSubmit={handleSubmit}>
              <div className="row m-0 p-0 form-group my-2">
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Firm Name</label>
                  <input
                    type="text"
                    name="firmnm"
                    onChange={handleChange}
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Firm Name"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstnm"
                    onChange={handleChange}
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="First Name"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Email ID</label>
                  <input
                    type="email"
                    onChange={handleChange}
                    name="email"
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Email"
                    required
                  />
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Fax Number</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="faxno"
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Fax Number"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Middle Name</label>
                  <input
                    type="text"
                    name="midnm"
                    onChange={handleChange}
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Middle Name"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Last Name</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="lastnm"
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Last Name"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Phone Number</label>
                  <input
                    className="p-md-2 p-0 text-secondary input1"
                    type="text"
                    name="phoneno"
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Drug Licience Number</label>
                  <input
                    className="p-md-2 p-0 text-secondary input1"
                    type="text"
                    name="licno"
                    onChange={handleChange}
                    placeholder="Drug Licience Number"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Drug Licience Expiry Date</label>
                  <input
                    style={{ width: "70%" }}
                    className="p-md-2 p-0 text-secondary input1"
                    type="date"
                    name="expdate"
                    onChange={handleChange}
                    placeholder="Licience Expiry Date"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>GSTN Number</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    className="p-md-2 p-0 text-secondary input1"
                    name="gstno"
                    placeholder="GSTN Number"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Food Licience No</label>
                  <input
                    type="text"
                    className="p-md-2 p-0 text-secondary input1"
                    name="foodlic"
                    onChange={handleChange}
                    placeholder="Food Licience No"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Pan Number</label>
                  <input
                    type="text"
                    name="pan"
                    onChange={handleChange}
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Pan Number"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Address</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="adrs"
                    className="p-md-2 p-0 text-secondary input1"
                    placeholder="Address"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Scheme</label>
                  <select
                    name="scheme"
                    className="p-0 text-secondary input1"
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Scheme</option>
                    <option value="Scheme 1">Scheme 1</option>
                    <option value="Scheme 2">Scheme 2</option>
                  </select>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Discount</label>
                  <select
                    name="disc"
                    className="p-0 text-secondary input1"
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Discount</option>
                    <option value="1%">1%</option>
                    <option value="2%">2%</option>
                    <option value="3%">3%</option>
                    <option value="4%">4%</option>
                    <option value="5%">5%</option>
                  </select>
                </div>

                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Active Party</label>
                  <div style={{ width: "70%" }}>
                    <input
                      type="radio"
                      name="aparty"
                      onChange={handleChange}
                      onClick={() => setCheck(true)}
                      className={`mx-3 ${checked ? "text-info" : "text-dark"}`}
                      value="Yes"
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      onClick={() => setCheck(true)}
                      name="aparty"
                      onChange={handleChange}
                      className={`mx-3 ${checked ? "text-info" : "text-dark"}`}
                      value="No"
                    />{" "}
                    No
                  </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Customer Type</label>
                  <div style={{ width: "70%" }}>
                    <input
                      type="radio"
                      onChange={handleChange}
                      name="custTp"
                      className="mx-3"
                      value="Dealer"
                    />{" "}
                    Dealer
                    <input
                      type="radio"
                      name="custTp"
                      className="mx-3"
                      onChange={handleChange}
                      value="Retailer"
                    />{" "}
                    Retailer
                  </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>City</label>
                  <select
                    name="city"
                    onChange={handleChange}
                    className="p-1 text-secondary input1"
                    required
                  >
                    <option value="">Select City</option>
                    <option value="Ahmednagar">Ahmednagar</option>
                    <option value="Pune">Pune</option>
                    <option value="Mumbai">Mumbai</option>
                  </select>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Opening Balance</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="openBal"
                    placeholder="Opening Balance"
                    className="p-1 text-secondary input1"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Closing Balance</label>
                  <input
                    type="text"
                    onChange={handleChange}
                    name="closeBal"
                    placeholder="Closing Balance"
                    className="p-1 text-secondary input1"
                    required
                  />
                </div>
              </div>
              <div className="row m-0 p-0">
                <div className="col-lg-3 col-md-6 col-12">
                  <div className="row m-0 p-0">
                    <div className="col-lg-4 col-sm-6 col-12 p-3">
                      <button
                        type="submit"
                        className="btn btn-outline-dark px-4 py-2"
                      >
                        Add
                      </button>
                    </div>
                    <div className="col-lg-4 col-sm-6 col-12 p-3">
                      <Link href="/view_party">
                        <button
                          type="button"
                          className="btn btn-outline-info px-4 py-2"
                        >
                          View
                        </button>
                      </Link>
                    </div>
                    <div className="col-lg-4 col-sm-6 col-12 p-3">
                      <button
                        type="button"
                        className="btn btn-outline-warning px-4 py-2"
                        onClick={handleReset}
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
