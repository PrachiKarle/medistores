"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  //data 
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

  //filter by name
  const filterdata = () => {
    setData(
      data.filter((val) => {
        return val.firstName == search;
      })
    );
  };


  //delete 
  const deleteParty=async(id)=>{
     if (confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await axios.delete(`/api/party/${id}`);
        alert(res.data.message);
        window.location.reload();
      } catch (error) {
        console.log("Delete failed:", error.response?.data || error.message);
      }
    }
  }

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
              <h5 className="text-light col-md-6 col-12">Customers List</h5>
              <div className="form-group d-flex align-items-center justify-content-center col-md-6 col-12 m-0 p-0">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input1 p-3"
                  style={{ width: "100%" }}
                  placeholder="Search by Customer Name"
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

            {/* table */}
            <div className="p-3 table-responsive">
              <table className="table table-bordered table-hover text-center">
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

                        <td className="d-flex justify-content-between">
                          <Link href={`/edit_party?id=${val.id}`}>
                            <i className="bi bi-pencil-square text-success fw-bold"></i>
                          </Link>
                          <i
                            className="bi bi-trash text-danger fw-bold"
                            onClick={() => deleteParty(val.id)}
                          ></i>
                        </td>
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
