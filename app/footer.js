export default function Footer() {
  return (
    <div
      className="row m-0 px-3 py-4"
      style={{
        backgroundColor: "#F2EDF3",
        borderTop: "1px solid rgb(156, 159, 166)",
        color: "rgb(156, 159, 166)",
        fontSize: "14px",width:"100%"
      }}
    >
      <div className="col-md-11 col-12">
        <b className="fw-normal">
          Copyright © 2025.All Rights Reserved By{" "}
          <a href="" style={{ color: "rgb(27, 207, 180)" }}>
            TrenchCoders
          </a>
          . All rights reserved.
        </b>
      </div>

      <div className="col-md-1 col-12">
        <b className="fw-normal">The Medicine</b>{" "}
      </div>
    </div>
  );
}
