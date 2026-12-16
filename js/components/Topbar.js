(function () {
  const { html, data } = window.GEMS;
  const { useState } = React;

  function Topbar({ pendingCount = 0, onGoHome, onNotificationClick }) {
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);

    const notifications = [
      {
        id: 1,
        type: "rio",
        title: "এসিআর আবেদন মূল্যায়ন",
        description:
          "মোহাম্মদ ইসমাইল আলম (২২২৫৫৫), সহকারী প্রোগ্রামার এর ০১-০১-২০২৫ থেকে ৩১-১২-২০২৫ তারিখের একটি এসিআর মূল্যায়নের জন্য আপনার কাছে প্রেরণ করা হয়েছে",
        date: "০৮/১২/২০২৬, ০৩:১৫ পিএম",
      },
      {
        id: 2,
        type: "cso",
        title: "এসিআর আবেদন মূল্যায়ন",
        description:
          "মোহাম্মদ ইসমাইল আলম (২২২৫৫৫), সহকারী প্রোগ্রামার এর ০১-০১-২০২৫ থেকে ৩১-১২-২০২৫ তারিখের একটি এসিআর মূল্যায়নের জন্য আপনার কাছে প্রেরণ করা হয়েছে",
        date: "০৮/১২/২০২৬, ০৩:১০ পিএম",
      },
    ];

    const handleNotificationClick = (notification) => {
      setIsNotificationOpen(false);

      if (onNotificationClick) {
        onNotificationClick(notification);
      }
    };

    return html`
      <header
        className="gems-topbar d-flex align-items-center justify-content-between px-4"
      >
        <button
          type="button"
          className="btn btn-sm btn-outline-primary bg-primary bg-opacity-10 border-0"
          onClick=${onGoHome}
        >
          <i className="bi bi-house-door me-1"></i>
          হোম
        </button>

        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="notification-bell-button"
            onClick=${() => setIsNotificationOpen(!isNotificationOpen)}
            aria-label="নোটিফিকেশন"
            aria-expanded=${isNotificationOpen}
          >
            <i className="bi bi-bell fs-4 text-warning"></i>

            ${pendingCount > 0
              ? html`
                  <span className="notification-count">
                    ${data.toBnDigits
                      ? data.toBnDigits(pendingCount)
                      : pendingCount}
                  </span>
                `
              : ""}
          </button>

          <i className="bi bi-grid-fill fs-4 text-primary"></i>

          <div className="topbar-profile">
            <img
              src="./assets/3e3bd658-047a-4714-a1ed-02b10d13fa22_profileimages_31f51ea9-aa50-4b73-b5de-c6d385d43a82.jpg"
              alt="Profile"
            />
          </div>
        </div>

        <${window.GEMS.components.NotificationDrawer}
          isOpen=${isNotificationOpen}
          notifications=${notifications}
          onClose=${() => setIsNotificationOpen(false)}
          onNotificationClick=${handleNotificationClick}
        />
      </header>
    `;
  }

  window.GEMS.components.Topbar = Topbar;
})();
