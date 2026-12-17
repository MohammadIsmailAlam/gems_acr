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
                className="rounded-circle overflow-hidden bg-primary bg-opacity-10 text-primary fw-bold fs-3 d-flex align-items-center justify-content-center flex-shrink-0"
                style=${{ width: 76, height: 76 }}
              >
                ${acr.image
                  ? html`
                      <img
                        src=${acr.image}
                        alt=${acr.name}
                        className="w-100 h-100"
                        style=${{ objectFit: "cover" }}
                      />
                    `
                  : html` ${acr.name.charAt(0)} `}
              </div>
              <div>
                <h6 className="fw-bold text-primary mb-1">${acr.name}</h6>
                <div className="text-muted">
                  <i className="bi bi-briefcase me-1"></i> ${acr.designation},
                  ${acr.ministry}
                </div>
                <div className="text-muted">
                  <i className="bi bi-envelope me-1"></i> ${acr.email}
                </div>
                <div className="text-muted">
                  <i className="bi bi-telephone me-1"></i> ${acr.phone} |
                  পরিচিতি: ${acr.id}
                </div>
              </div>
            </div>
            <div className="col-md-5 ps-md-4 mt-3 mt-md-0">
              <div className="d-flex justify-content-center">
                <div style=${{ minWidth: "280px" }}>
                  ${[
                    ["এসিআর বছর :", acr.year],
                    ["এসিআর সময়কাল :", acr.period],
                    ["এসিআর ধরণ :", acr.type],
                    ["এসিআর প্রযোজ্য :", "হ্যাঁ"],
                  ].map(
                    ([label, value]) => html`
                      <div className="d-flex mb-1">
                        <span
                          className="text-muted"
                          style=${{ width: "125px" }}
                        >
                          ${label}
                        </span>
                        <span>${value}</span>
                      </div>
                    `,
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.GEMS.components.AcrFormHeader = AcrFormHeader;
})();
