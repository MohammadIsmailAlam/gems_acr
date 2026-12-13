(function () {
  const { useState, useMemo } = React;
  const { html, data } = window.GEMS;

  function AcrListView({
    activeTab,
    onTabChange,
    incomingList,
    evaluatedList,
    onSelectAcr,
  }) {
    const [filterId, setFilterId] = useState("");
    const [filterYear, setFilterYear] = useState("");
    const [filterDesig, setFilterDesig] = useState("");

    const filteredIncoming = useMemo(
      () =>
        incomingList.filter(
          (item) =>
            (!filterId ||
              item.id.includes(filterId) ||
              item.rawId.includes(filterId)) &&
            (!filterYear || item.year === filterYear) &&
            (!filterDesig || item.designation === filterDesig),
        ),
      [incomingList, filterId, filterYear, filterDesig],
    );

    const filteredEvaluated = useMemo(
      () =>
        evaluatedList.filter(
          (item) =>
            (!filterId ||
              item.id.includes(filterId) ||
              item.rawId.includes(filterId)) &&
            (!filterYear || item.year === filterYear) &&
            (!filterDesig || item.designation === filterDesig),
        ),
      [evaluatedList, filterId, filterYear, filterDesig],
    );

    const rows =
      activeTab === "incoming" ? filteredIncoming : filteredEvaluated;

    return html`
      <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">অনুবেদনকারীর পর্যালোচনাধীন এসিআরসমূহ</h5>
          <span className="text-muted small">
            <i className="bi bi-stars text-primary me-1"></i> প্রোটোটাইপ সংস্করণ
          </span>
        </div>

        <!-- Search Filter Bar -->
        <div className="card border-0 shadow-sm mb-3">
          <div className="card-body py-3">
            <div className="row g-2 align-items-center">
              <div className="col-md-3">
                <div className="input-group input-group-sm">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="পরিচিতি নম্বর"
                    value=${filterId}
                    onChange=${(e) => setFilterId(e.target.value)}
                  />
                  <span className="input-group-text bg-white">
                    <i className="bi bi-person-badge"></i>
                  </span>
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select form-select-sm"
                  value=${filterYear}
                  onChange=${(e) => setFilterYear(e.target.value)}
                >
                  <option value="">এসিআর বছর বাছাই করুন</option>
                  <option value="২০২৩">২০২৩</option>
                  <option value="২০২২">২০২২</option>
                  <option value="২০২১">২০২১</option>
                </select>
              </div>
              <div className="col-md-2">
                <select
                  className="form-select form-select-sm"
                  value=${filterDesig}
                  onChange=${(e) => setFilterDesig(e.target.value)}
                >
                  <option value="">পদ</option>
                  <option value="সিনিয়র কনসালটেন্ট">সিনিয়র কনসালটেন্ট</option>
                </select>
              </div>
              <div className="col-md-4 d-flex gap-2">
                <button className="btn btn-sm btn-primary px-3">
                  <i className="bi bi-search me-1"></i> অনুসন্ধান করুন
                </button>
                <button
                  className="btn btn-sm btn-light border px-3"
                  onClick=${() => {
                    setFilterId("");
                    setFilterYear("");
                    setFilterDesig("");
                  }}
                >
                  <i className="bi bi-arrow-clockwise me-1"></i> রিসেট
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabs & Table -->
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-bottom pt-2 pb-0">
            <ul className="nav nav-tabs gems-tabs">
              <li className="nav-item">
                <button
                  className=${`nav-link ${activeTab === "incoming" ? "active" : ""}`}
                  onClick=${() => onTabChange("incoming")}
                >
                  আগত এসিআর (${data.toBnDigits(filteredIncoming.length)})
                </button>
              </li>
              <li className="nav-item">
                <button
                  className=${`nav-link ${activeTab === "evaluated" ? "active" : ""}`}
                  onClick=${() => onTabChange("evaluated")}
                >
                  মূল্যায়নকৃত এসিআর
                  (${data.toBnDigits(filteredEvaluated.length)})
                </button>
              </li>
            </ul>
          </div>

          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light text-muted small">
                  <tr>
                    <th className="ps-4">ক্রমিক</th>
                    <th>নাম (পরিচিতি নম্বর) ও পদ</th>
                    <th>এসিআর-এর বছর ও ধরণ</th>
                    <th>সময়কাল</th>
                    <th>প্রাপ্তির তারিখ</th>
                    <th>বর্তমান অবস্থা</th>
                    ${activeTab === "evaluated" &&
                    html`<th>মূল্যায়ন তারিখ</th>`}
                    <th className="text-end pe-4">কার্যক্রম</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(
                    (item, idx) => html`
                      <tr
                        key=${`${item.id}-${item.year}`}
                        style=${{
                          cursor:
                            activeTab === "incoming" ? "pointer" : "default",
                        }}
                        onClick=${() =>
                          activeTab === "incoming" && onSelectAcr(item)}
                      >
                        <td className="ps-4">
                          ${data.toBnDigits(String(idx + 1).padStart(2, "0"))}
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div
                              className="rounded bg-primary bg-opacity-10 text-primary fw-bold d-flex align-items-center justify-content-center"
                              style=${{ width: 38, height: 38 }}
                            >
                              ${item.name.charAt(0)}
                            </div>
                            <div>
                              <div className="fw-semibold text-dark">
                                ${item.name} (${item.id})
                              </div>
                              <div className="text-muted small">
                                ${item.designation}
                              </div>
                              <div className="text-muted small">
                                ${item.ministry}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="fw-semibold">${item.year}</div>
                          <div className="text-muted small">${item.type}</div>
                        </td>
                        <td>
                          <div className="fw-semibold">${item.duration}</div>
                          <div className="text-muted small">${item.period}</div>
                        </td>
                        <td>
                          <div>${item.receivedDate}</div>
                          <div className="text-muted small">
                            ${item.receivedTime}
                          </div>
                        </td>
                        <td>
                          <span
                            className=${activeTab === "incoming"
                              ? "badge-pending"
                              : "badge-evaluated"}
                          >
                            ${item.status}
                          </span>
                        </td>
                        ${activeTab === "evaluated" &&
                        html`
                          <td>
                            <div>${item.evalDate}</div>
                            <div className="text-muted small">
                              ${item.evalTime}
                            </div>
                          </td>
                        `}
                        <td
                          className="text-end pe-4"
                          onClick=${(e) => e.stopPropagation()}
                        >
                          ${activeTab === "incoming"
                            ? html`
                                <button
                                  className="btn btn-sm btn-outline-primary"
                                  onClick=${() => onSelectAcr(item)}
                                >
                                  <i className="bi bi-pencil-square me-1"></i>
                                  মূল্যায়ন করুন
                                </button>
                              `
                            : html`
                                <span
                                  className="badge bg-light text-dark border"
                                >
                                  নম্বর: ${data.toBnDigits(item.score || 92)}
                                </span>
                              `}
                        </td>
                      </tr>
                    `,
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.GEMS.components.AcrListView = AcrListView;
})();
