(function () {
  const { html } = window.GEMS;

  function Dashboard() {
    return html`
      <div
        className="d-flex flex-column align-items-center justify-content-center text-center"
        style=${{ minHeight: "calc(100vh - 140px)" }}
      >
        <div className="mb-3">
          <img
            src="../../assets/bd-govt-bn.png"
            alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
            style=${{
              width: "150px",
              height: "150px",
              objectFit: "contain",
            }}
          />
        </div>

        <div
          className="fw-bold"
          style=${{
            fontSize: "20px",
            color: "#2d3748",
            marginTop: "50px",
          }}
        >
          এসিআর-এ আপনাকে স্বাগত!
        </div>
      </div>
    `;
  }

  window.GEMS.components.Dashboard = Dashboard;
})();
