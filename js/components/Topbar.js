(function () {
  const { html, data } = window.GEMS;

  function Topbar({ pendingCount, onGoHome }) {
    return html`
      <header
        className="gems-topbar d-flex align-items-center justify-content-between px-4"
      >
        <button
          className="btn btn-sm btn-outline-primary bg-primary bg-opacity-10 border-0"
          onClick=${onGoHome}
        >
          <i className="bi bi-house-door me-1"></i> হোম
        </button>

        <div className="d-flex align-items-center gap-3">
          <div className="position-relative">
            <i className="bi bi-bell fs-4 text-warning"></i>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style=${{ fontSize: 10 }}
            >
              ${data.toBnDigits(pendingCount)}
            </span>
          </div>
          <i className="bi bi-grid-fill fs-4 text-primary"></i>
          <div
            className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center fw-bold"
            style=${{ width: 40, height: 40 }}
          >
            <img
              src="./assets/3e3bd658-047a-4714-a1ed-02b10d13fa22_profileimages_31f51ea9-aa50-4b73-b5de-c6d385d43a82.jpg"
              alt="Profile Img"
              style=${{
                width: 50,
                height: 50,
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </header>
    `;
  }

  window.GEMS.components.Topbar = Topbar;
})();
