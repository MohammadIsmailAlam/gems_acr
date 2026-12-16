(function () {
  const { html } = window.GEMS;

  function NotificationDrawer({
    isOpen,
    notifications = [],
    onClose,
    onNotificationClick,
  }) {
    if (!isOpen) return null;

    return html`
      <div className="notification-overlay" onClick=${onClose}>
        <aside
          className="notification-drawer"
          onClick=${(event) => event.stopPropagation()}
        >
          <div className="notification-header">
            <div className="d-flex align-items-center gap-3">
              <h5 className="notification-heading mb-0">নোটিফিকেশন</h5>

              <span className="notification-read-text">
                সর্বশেষ পঠিত হিসাবের জন্য ক্লিক করুন
              </span>
            </div>

            <button
              type="button"
              className="notification-close"
              onClick=${onClose}
              aria-label="নোটিফিকেশন বন্ধ করুন"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <div className="notification-list">
            ${notifications.length > 0
              ? notifications.map(
                  (notification, index) => html`
                    <div
                      key=${notification.id || index}
                      className="notification-item"
                      role="button"
                      tabindex="0"
                      onClick=${() =>
                        onNotificationClick &&
                        onNotificationClick(notification)}
                      onKeyDown=${(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();

                          onNotificationClick &&
                            onNotificationClick(notification);
                        }
                      }}
                    >
                      <div className="notification-item-icon">
                        <i className="bi bi-shield-shaded"></i>
                      </div>

                      <div className="notification-item-content">
                        <h6 className="notification-item-title">
                          ${notification.title}
                        </h6>

                        <p className="notification-item-description">
                          ${notification.description}
                        </p>

                        <div className="notification-item-date">
                          ${notification.date}
                        </div>
                      </div>
                    </div>
                  `,
                )
              : html`
                  <div className="notification-empty">
                    <i className="bi bi-bell-slash"></i>
                    <p>কোনো নোটিফিকেশন নেই</p>
                  </div>
                `}
          </div>
        </aside>
      </div>
    `;
  }

  window.GEMS.components.NotificationDrawer = NotificationDrawer;
})();
