"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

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

  useEffect(() => {
    async function fetchdata() {
      var d1 = await axios.get(`/api/party/${id}`);
      const d = d1.data;
      // console.log(d);
      setParty({
        firmnm: d.firmName || "",
        firstnm: d.firstName || "",
        midnm: d.middleName || "",
        lastnm: d.lastName || "",
        email: d.email || "",
        faxno: d.faxNumber || "",
        phoneno: d.phoneNumber || "",
        licno: d.drugLicenseNumber || "",
        expdate:
          new Date(d.drugLicenseExpiry).toISOString().split("T")[0] || "",
        gstno: d.gstnNumber || "",
        foodlic: d.foodLicenseNumber || "",
        pan: d.panNumber || "",
        adrs: d.address || "",
        scheme: d.scheme || "",
        disc: d.discount || "",
        aparty: d.activeParty || "",
        custTp: d.customerType || "",
        city: d.city || "",
        openBal: d.openingBalance || "",
        closeBal: d.closingBalance || "",
      });
    }
    fetchdata();
  }, []);

  //  Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setParty({ ...party, [name]: value });
  };

  //  Handle form submission
  const handleSubmit = async (e) => {
    if (confirm("Are you sure you want to update this party detail?")) {
      try {
        e.preventDefault();
        const response=await axios.put(`/api/party/${id}`,party);
        console.log(response.message);
        router.push("/view_party");
      } 
      catch (err) {
        console.log(err.message);
      }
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
                  <label>Firm Name</label>
                  <input
                    type="text"
                    name="firmnm"
                    value={party.firmnm}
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
                    value={party.firstnm}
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
                    value={party.email}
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
                    value={party.faxno}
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
                    value={party.midnm}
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
                    value={party.lastnm}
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
                    value={party.phoneno}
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
                    value={party.licno}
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
                    value={party.expdate}
                    onChange={handleChange}
                    placeholder="Licience Expiry Date"
                    required
                  />
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>GSTN Number</label>
                  <input
                    type="text"
                    value={party.gstno}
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
                    value={party.foodlic}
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
                    value={party.pan}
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
                    value={party.adrs}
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
                    value={party.scheme}
                    className="p-0 text-secondary input1"
                    onChange={handleChange}
                    required
                  >
                    <option value="sel">Select Scheme</option>
                    <option value="Scheme 1">Scheme 1</option>
                    <option value="Scheme 2">Scheme 2</option>
                  </select>
                </div>
                <div className="col-lg-4 col-sm-6 col-12 d-flex justify-content-between my-3">
                  <label>Discount</label>
                  <select
                    name="disc"
                    value={party.disc}
                    className="p-0 text-secondary input1"
                    onChange={handleChange}
                    required
                  >
                    <option value="sel">Select Discount</option>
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
                      checked={party.aparty == "Yes"}
                      value="Yes"
                    />{" "}
                    Yes
                    <input
                      type="radio"
                      onClick={() => setCheck(true)}
                      name="aparty"
                      onChange={handleChange}
                      checked={party.aparty == "No"}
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
                      checked={party.custTp == "Dealer"}
                      value="Dealer"
                    />{" "}
                    Dealer
                    <input
                      type="radio"
                      name="custTp"
                      className="mx-3"
                      checked={party.custTp == "Retailer"}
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
                    value={party.city}
                    className="p-1 text-secondary input1"
                    required
                  >
                    <option value="sel">Select City</option>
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
                    value={party.openBal}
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
                    value={party.closeBal}
                    placeholder="Closing Balance"
                    className="p-1 text-secondary input1"
                    required
                  />
                </div>
              </div>

              <div className="row m-0 p-0">
                <div className="col-lg-4 col-sm-6 col-12 p-3 m-auto">
                  <button
                    type="submit"
                    className="btn btn-outline-dark px-4 py-2"
                  >
                    Update
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
