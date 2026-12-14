(function () {
  const { useState, useMemo, useEffect } = React;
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
    const [openMenuKey, setOpenMenuKey] = useState(null);
    const [menuPos, setMenuPos] = useState({});

    useEffect(() => {
      if (!openMenuKey) return;

      const close = () => setOpenMenuKey(null);
      const handleOutsideClick = (e) => {
        if (!e.target.closest(".acr-row-actions")) close();
      };

      document.addEventListener("click", handleOutsideClick);
      // A fixed menu does not follow scrolling, so close it instead
      window.addEventListener("scroll", close, true);
      window.addEventListener("resize", close);

      return () => {
        document.removeEventListener("click", handleOutsideClick);
        window.removeEventListener("scroll", close, true);
        window.removeEventListener("resize", close);
      };
    }, [openMenuKey]);

    // Fixed positioning lets the menu escape the .table-responsive clipping
    const toggleMenu = (e, rowKey) => {
      if (openMenuKey === rowKey) {
        setOpenMenuKey(null);
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const openUp = window.innerHeight - rect.bottom < 70;

      setMenuPos({
        position: "fixed",
        left: "auto",
        right: document.documentElement.clientWidth - rect.right,
        top: openUp ? "auto" : rect.bottom + 4,
        bottom: openUp ? window.innerHeight - rect.top + 4 : "auto",
        margin: 0,
        minWidth: 150,
        zIndex: 1050,
      });
      setOpenMenuKey(rowKey);
    };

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
                  onClick=${() => {
                    setOpenMenuKey(null);
                    onTabChange("incoming");
                  }}
                >
                  আগত এসিআর (${data.toBnDigits(filteredIncoming.length)})
                </button>
              </li>
              <li className="nav-item">
                <button
                  className=${`nav-link ${activeTab === "evaluated" ? "active" : ""}`}
                  onClick=${() => {
                    setOpenMenuKey(null);
                    onTabChange("evaluated");
                  }}
                >
                  মূল্যায়নকৃত এসিআর
                  (${data.toBnDigits(filteredEvaluated.length)})
                </button>
              </li>
            </ul>
          </div>

          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table align-middle mt-2 mb-0 acr-list-table">
                <thead className="text-muted">
                  <tr>
                    <th className="ps-4">ক্রমিক</th>
                    <th>নাম (পরিচিতি নম্বর) ও পদ</th>
                    <th className="text-center">এসিআর-এর বছর ও ধরণ</th>
                    <th className="text-center">সময়কাল</th>
                    <th className="text-center">প্রাপ্তির তারিখ</th>
                    <th className="text-center">বর্তমান অবস্থা</th>
                    ${activeTab === "evaluated" &&
                    html`<th className="text-center">মূল্যায়ন তারিখ</th>`}
                    <th className="text-end pe-4">কার্যক্রম</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map((item, idx) => {
                    const rowKey = `${item.id}-${item.year}`;
                    const isMenuOpen = openMenuKey === rowKey;
                    const isEvaluatedTab = activeTab === "evaluated";

                    return html`
                      <tr key=${rowKey}>
                        <td className="ps-4">
                          ${data.toBnDigits(String(idx + 1).padStart(2, "0"))}
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div
                              className="rounded bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center"
                              style=${{ width: 38, height: 38 }}
                            >
                              ${item.name.charAt(0)}
                            </div>
                            <div>
                              <div className="text-dark">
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
                        <td className="text-center">
                          <div>${item.year}</div>
                          <div className="text-muted small">${item.type}</div>
                        </td>
                        <td className="text-center">
                          <div>${item.duration}</div>
                          <div className="text-muted small">${item.period}</div>
                        </td>
                        <td className="text-center">
                          <div>${item.receivedDate}</div>
                          <div className="text-muted small">
                            ${item.receivedTime}
                          </div>
                        </td>
                        <td className="text-center">
                          <span
                            className=${!isEvaluatedTab
                              ? "badge-pending"
                              : "badge-evaluated"}
                          >
                            ${item.status}
                          </span>
                        </td>
                        ${isEvaluatedTab &&
                        html`
                          <td className="text-center">
                            <div>${item.evalDate}</div>
                            <div className="text-muted small">
                              ${item.evalTime}
                            </div>
                          </td>
                        `}
                        <td className="text-end pe-4">
                          <div className="d-inline-block acr-row-actions">
                            <button
                              type="button"
                              className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center"
                              aria-expanded=${isMenuOpen}
                              title="কার্যক্রম"
                              style=${{ width: 32, height: 32 }}
                              onClick=${(e) => toggleMenu(e, rowKey)}
                            >
                              <i className="bi bi-three-dots-vertical"></i>
                            </button>

                            ${isMenuOpen &&
                            html`
                              <ul
                                className="dropdown-menu show shadow-sm border-0"
                                style=${menuPos}
                              >
                                <li>
                                  <button
                                    type="button"
                                    className="dropdown-item d-flex align-items-center gap-2 py-2"
                                    onClick=${() => {
                                      setOpenMenuKey(null);
                                      onSelectAcr(item, {
                                        readOnly: isEvaluatedTab,
                                      });
                                    }}
                                  >
                                    <i className="bi bi-book text-primary"></i>
                                    <span className="small"> বিস্তারিত </span>
                                  </button>
                                </li>
                              </ul>
                            `}
                          </div>
                        </td>
                      </tr>
                    `;
                  })}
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
