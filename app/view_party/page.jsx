"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      try {
        var d = await axios.get("/api/party");
        setData(d.data);
      } catch (err) {
        console.log(err.message);
      }
    }
    fetchdata();
  }, []);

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
          <div className="m-0 p-0 container-fluid" style={{ backgroundColor: "white" }}>
            <div className="p-3 bg-primary row m-0">
              <h5 className="text-light col-md-6 col-12">Customers List</h5>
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
                  <tr className="tr1">
                    <th>firmName </th>
                    <th>firstName </th>
                    <th>email </th>
                    <th>faxNumber </th>
                    <th>phoneNumber </th>
                    <th>drugLicenseNumber </th>
                    <th>drugLicenseExpiry </th>
                    <th>gstnNumber </th>
                    <th>foodLicenseNumber </th>
                    <th>panNumber </th>
                    <th>address </th>
                    <th>scheme </th>
                    <th>discount </th>
                    <th>activeParty </th>
                    <th>customerType </th>
                    <th>city </th>
                    <th>openingBalance </th>
                    <th>closingBalance</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((val) => {
                    return (
                      <tr key={val.id}>
                        <td>{val.firmName}</td>
                        <td>{val.firstName}</td>

                        <td>{val.email}</td>
                        <td>{val.faxNumber}</td>
                        <td>{val.phoneNumber}</td>
                        <td>{val.drugLicenseNumber}</td>
                        <td>{val.drugLicenseExpiry}</td>
                        <td>{val.gstnNumber}</td>
                        <td>{val.foodLicenseNumber}</td>
                        <td>{val.panNumber}</td>
                        <td>{val.address}</td>
                        <td>{val.scheme}</td>
                        <td>{val.discount}</td>
                        <td>{val.activeParty}</td>
                        <td>{val.customerType}</td>
                        <td>{val.city}</td>
                        <td>{val.openingBalance}</td>
                        <td>{val.closingBalance}</td>
                        <td></td>
                        <td></td>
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
