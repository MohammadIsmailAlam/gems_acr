(function () {
  const { html } = window.GEMS;

  function AcrFormHeader({ acr }) {
    return html`
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <div className="row align-items-center">
            <div
              className="col-md-7 d-flex align-items-center gap-3 border-end"
            >
              <div
                className="rounded bg-primary bg-opacity-10 text-primary fw-bold fs-3 d-flex align-items-center justify-content-center"
                style=${{ width: 68, height: 68 }}
              >
                ${acr.name.charAt(0)}
              </div>
              <div>
                <h6 className="fw-bold text-primary mb-1">${acr.name}</h6>
                <div className="small text-muted">
                  <i className="bi bi-briefcase me-1"></i> ${acr.designation},
                  ${acr.ministry}
                </div>
                <div className="small text-muted">
                  <i className="bi bi-envelope me-1"></i> ${acr.email}
                </div>
                <div className="small text-muted">
                  <i className="bi bi-telephone me-1"></i> ${acr.phone} |
                  পরিচিতি: ${acr.id}
                </div>
              </div>
            </div>
            <div className="col-md-5 ps-md-4 mt-3 mt-md-0 small">
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">এসিআর বছর :</span>
                <strong>${acr.year}</strong>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">এসিআর সময়কাল :</span>
                <strong>${acr.period}</strong>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">এসিআর ধরণ :</span>
                <strong>${acr.type}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">এসিআর প্রযোজ্য :</span>
                <strong>হ্যাঁ</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.GEMS.components.AcrFormHeader = AcrFormHeader;
})();
