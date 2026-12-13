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
            <i className="bi bi-bell fs-5 text-warning"></i>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style=${{ fontSize: 10 }}
            >
              ${data.toBnDigits(pendingCount)}
            </span>
          </div>
          <i className="bi bi-grid-fill fs-5 text-primary"></i>
          <div
            className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center fw-bold"
            style=${{ width: 34, height: 34 }}
          >
            আ
          </div>
        </div>
      </header>
    `;
  }

  window.GEMS.components.Topbar = Topbar;
})();
