"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    const button = document.getElementById("fullscreen-button");
    if (!button) return;

    button.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
    });
  }, []);

  const pathname = usePathname();
  const linkClass = (path) => {
    return pathname === path
      ? "nav-link active text-secondary" // active page
      : "nav-link text-secondary"; // normal page
  };

  return (
    <div className="d-flex">
      {/* Main Navbar */}
      <nav
        className="navbar navbar-expand-lg w-100"
        style={{
          backgroundColor: "white",
          position: "relative",
          top: "0",
          left: "0",
        }}
      >
        <div className="row d-flex align-items-center w-100 m-0 p-0">
          <div className="col-md-7 col-12 m-0 p-0">
            <div className="row m-0 p-0">
              {/* Logo */}
              <div className="col-md-2 col-sm-3 col-1 fw-bold">
                <h2 className="text-center">M</h2>
              </div>

              {/* Toggle Button */}
              <button
                className="btn col-md-1 col-sm-2 col-2 text-center"
                data-bs-toggle="collapse"
                data-bs-target="#id1"
                style={{ border: "none" }}
              >
                <i className="bi bi-list"></i>
              </button>

              {/* Search */}
              <div className="d-md-flex justify-content-md-start justify-content-center align-items-center col-lg-8 col-sm-7 col-9 p-0">
                <div className="d-flex">
                  <i className="bi bi-search text-secondary px-2 mt-2"></i>
                  <input
                    type="search"
                    className="p-2 form-control w-100"
                    style={{ border: "transparent" }}
                    placeholder="Search Projects"
                  />
                </div>
              </div>
            </div>
            {/* Sidebar */}
            <div
              id="id1"
              className={`text-dark p-4 `}
              style={{
                height: "100vh",
                transition: "0.3s",
                backgroundColor: "white",
                position: "absolute",
                top: "62px",
                left: "0",
              }}
            >
              <div className="text-center mb-4 mt-4 d-flex justify-content-between">
                <img
                  src="/face1.jpg"
                  style={{ height: "8vh", borderRadius: "50%" }}
                  alt=""
                />
                <div>
                  <p className="text-dark fw-bold fs-6">Somnath Sumbe</p>
                  <p
                    className="fw-normal text-left fs-6 text-secondary"
                    style={{ lineHeight: "0" }}
                  >
                    Developer
                  </p>
                </div>
              </div>
              <ul className="nav flex-column">
                <li className="nav-item my-3">
                  <strong
                    className="fw-normal d-flex justify-content-between"
                    onClick={() => setToggle(!toggle)}
                  >
                    <b className="fw-normal ms-3">Master</b>
                    <div>
                      <i
                        className={`bi text-secondary ${
                          toggle ? "bi-chevron-right" : "bi-chevron-left"
                        }
                      `}
                      ></i>
                      <i className={`bi text-secondary bi-crosshair ms-1`}></i>
                    </div>
                  </strong>
                  <ul
                    className={`nav flex-column mt-2 ${toggle ? "" : "d-none"}`}
                  >
                    <li className="">
                      <Link
                        href="/bankinfo"
                        className={linkClass("/bankinfo")}
                        style={{ fontSize: "small" }}
                      >
                        <i className="bi bi-arrow-right"></i> Bank Details
                      </Link>
                    </li>
                    <li className="">
                      <Link
                        href="/party"
                        className={linkClass("/party")}
                        style={{ fontSize: "small" }}
                      >
                        <i className="bi bi-arrow-right"></i> Party
                      </Link>
                    </li>
                    <li className="">
                      <Link
                        href="/products"
                        className={linkClass("/products")}
                        style={{ fontSize: "small" }}
                      >
                        <i className="bi bi-arrow-right"></i> Products
                      </Link>
                    </li>
                    <li className="">
                      <Link
                        href="/transport"
                        className={linkClass("/transport")}
                        style={{ fontSize: "small" }}
                      >
                        <i className="bi bi-arrow-right"></i> Transport
                      </Link>
                    </li>
                    <li className="">
                      <Link
                        href="/HSN"
                        className={linkClass("/HSN")}
                        style={{ fontSize: "small" }}
                      >
                        <i className="bi bi-arrow-right"></i> HSN
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link
                    href="/sales"
                    style={{ fontSize: "16px", fontWeight: "400" }}
                    className={`text-dark text-decoration-none d-flex justify-content-between fs-6 my-1 ${linkClass(
                      "/sales"
                    )}`}
                  >
                    Sales{" "}
                    <i className="bi bi-currency-dollar text-secondary fs-4"></i>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/purchase"
                    style={{ fontSize: "16px", fontWeight: "400" }}
                    className={`text-dark text-decoration-none d-flex justify-content-between fs-6 my-1 ${linkClass(
                      "/purchase"
                    )}`}
                  >
                    Purchase{" "}
                    <i className="bi bi-currency-dollar text-secondary fs-4"></i>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/accounting"
                    style={{ fontSize: "16px", fontWeight: "400" }}
                    className={`text-dark text-decoration-none d-flex justify-content-between fs-6 my-1 ${linkClass(
                      "/accounting"
                    )}`}
                  >
                    Accounting{" "}
                    <i className="bi bi-table text-secondary fs-4"></i>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/report"
                    style={{ fontSize: "16px", fontWeight: "400" }}
                    className={`text-dark text-decoration-none d-flex justify-content-between fs-6 my-1 ${linkClass(
                      "/report"
                    )}`}
                  >
                    Report{" "}
                    <i className="bi bi-list-stars text-secondary fs-4"></i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-5 col-12 m-0 p-0">
            {/* Right Icons */}
            <div className="row d-flex align-items-center m-0 p-0">
              <div className="d-flex col-sm-6 col-12">
                <img
                  src="/face1.jpg"
                  style={{ height: "5vh", borderRadius: "50%" }}
                  alt=""
                />
                <div className="dropdown" id="d1">
                  <h6
                    className="dropdown-toggle m-2 fw-normal"
                    data-bs-toggle="dropdown"
                    data-bs-target="#d1"
                    role="button"
                  >
                    Somnath Sumbe
                  </h6>
                  <ul
                    className="dropdown-menu"
                    style={{ listStyleType: "none" }}
                  >
                    <li className="dropdown-item d-flex align-items-center gap-2">
                      <Link href="/profile" className="nav-link text-dark">
                        <i
                          className="bi bi-person-fill text-danger fw-bold me-2"
                          style={{ fontSize: "medium" }}
                        ></i>

                        <span>Profile</span>
                      </Link>
                    </li>

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li className="dropdown-item d-flex align-items-center gap-2">
                      <i
                        className="bi bi-repeat fw-bold"
                        style={{
                          color: "rgb(27, 207, 180)",
                          fontSize: "medium",
                        }}
                      ></i>

                      <span>Activity Log</span>
                    </li>

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li className="dropdown-item d-flex align-items-center gap-2">
                      <i
                        className="bi bi-box-arrow-in-right fw-bold"
                        style={{ color: "#CC9DFF", fontSize: "medium" }}
                      ></i>

                      <span>Signout</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-center col-sm-2 col-6">
                <i
                  id="fullscreen-button"
                  className="bi bi-fullscreen text-secondary"
                ></i>
              </div>
              <div className="text-center col-sm-2 col-6">
                <Link href="/">
                  <i className="bi bi-envelope text-secondary"></i>
                </Link>
              </div>
              <div className="text-center col-sm-1 col-6">
                <Link href="/">
                  <i className="bi bi-bell text-secondary"></i>
                </Link>
              </div>
              <div className="text-center col-sm-1 col-6">
                <Link href="/">
                  <i className="bi bi-power text-secondary"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
