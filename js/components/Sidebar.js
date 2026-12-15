(function () {
  const { html } = window.GEMS;

  function Sidebar({
    collapsed,
    onToggle,
    onGoHome,
    onGoReview,
    onGoCountersign,
    activePage = "home",
  }) {
    const menuItems = [
      {
        icon: "bi-grid",
        label: "ড্যাশবোর্ড",
        page: "home",
        onClick: onGoHome,
      },
      {
        icon: "bi-list-check",
        label: "অনুবেদনকারীর পর্যালোচনা",
        page: "review",
        onClick: onGoReview,
      },
      {
        icon: "bi-list-check",
        label: "প্রতিস্বাক্ষরকারীর পর্যালোচনা",
        page: "countersign",
        onClick: onGoCountersign,
      },
    ];

    return html`
      <aside
        className=${`gems-sidebar flex-shrink-0 ${
          collapsed ? "collapsed" : ""
        }`}
      >
        <div
          className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom border-secondary border-opacity-25"
        >
          <div className="d-flex align-items-center gap-2">
            <img
              src="../../assets/bd-govt-bn.png"
              alt="Government Logo"
              style=${{
                width: 36,
                height: 36,
                objectFit: "contain",
              }}
            />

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
              <li className="nav-item" key=${item.page}>
                <a
                  className=${`nav-link ${
                    activePage === item.page ? "active" : ""
                  }`}
                  href="#"
                  title=${collapsed ? item.label : ""}
                  onClick=${(e) => {
                    e.preventDefault();

                    if (typeof item.onClick === "function") {
                      item.onClick();
                    }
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
