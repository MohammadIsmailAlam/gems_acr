(function () {
  const { html } = window.GEMS;

  function Sidebar({ collapsed, onToggle, onGoHome }) {
    const menuItems = [
      { icon: "bi-grid", label: "ড্যাশবোর্ড", active: false },
      { icon: "bi-file-earmark-text", label: "আমার এসিআরসমূহ", active: false },
      { icon: "bi-list-check", label: "অনুবেদনকারীর পর্যালোচনা", active: true },
      { icon: "bi-pen", label: "প্রতিস্বাক্ষরকারীর পর্যালোচনা", active: false },
      { icon: "bi-info-circle", label: "এসিআর সংক্রান্ত তথ্য", active: false },
      { icon: "bi-bar-chart", label: "এসিআর রিপোর্ট", active: false },
    ];

    return html`
      <aside
        className=${`gems-sidebar flex-shrink-0 ${collapsed ? "collapsed" : ""}`}
      >
        <div
          className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom border-secondary border-opacity-25"
        >
          <div className="d-flex align-items-center gap-2">
            <div
              className="bg-danger rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
              style=${{ width: 32, height: 32 }}
            >
              BD
            </div>
            ${!collapsed &&
            html`<span className="text-white fw-bold fs-5">GEMS</span>`}
          </div>
          <button
            className="btn btn-sm btn-light rounded-1 px-1 py-0"
            onClick=${onToggle}
            title="মেনু সংকোচন/প্রসারণ"
          >
            <i className=${`bi bi-chevron-${collapsed ? "right" : "left"}`}></i>
          </button>
        </div>

        <ul className="nav flex-column mt-2">
          ${menuItems.map(
            (item) => html`
              <li className="nav-item" key=${item.label}>
                <a
                  className=${`nav-link ${item.active ? "active" : ""}`}
                  href="#"
                  onClick=${(e) => {
                    e.preventDefault();
                    if (item.active) onGoHome();
                  }}
                >
                  <i className=${`bi ${item.icon}`}></i>
                  ${!collapsed && html`<span>${item.label}</span>`}
                </a>
              </li>
            `,
          )}
        </ul>
      </aside>
    `;
  }

  window.GEMS.components.Sidebar = Sidebar;
})();
