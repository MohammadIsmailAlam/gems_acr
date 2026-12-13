(function () {
  const { html } = window.GEMS;

  function Dashboard() {
    const emblemSvg = html`
      <svg
        width="124"
        height="124"
        viewBox="0 0 124 124"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
      >
        <circle
          cx="62"
          cy="62"
          r="57"
          fill="#ffffff"
          stroke="#006a4e"
          strokeWidth="3.5"
        />
        <circle cx="62" cy="62" r="45" fill="#f42a41" />
        <path
          d="M57 42 C63 40, 70 43, 73 48 C76 53, 74 59, 69 62 C73 66, 74 74, 68 79 C63 83, 56 81, 53 76 C50 71, 52 65, 50 60 C48 54, 51 45, 57 42 Z"
          fill="#ffd700"
        />
        <text
          x="62"
          y="16"
          textAnchor="middle"
          fill="#006a4e"
          fontSize="8.5"
          fontWeight="700"
        >
          গণপ্রজাতন্ত্রী বাংলাদেশ
        </text>
        <text
          x="62"
          y="114"
          textAnchor="middle"
          fill="#006a4e"
          fontSize="9"
          fontWeight="700"
        >
          সরকার
        </text>
      </svg>
    `;

    return html`
      <div
        className="d-flex flex-column align-items-center justify-content-center text-center"
        style=${{ minHeight: "calc(100vh - 140px)" }}
      >
        <div className="mb-3">${emblemSvg}</div>
        <div
          className="fw-bold"
          style=${{ fontSize: "15px", color: "#2d3748" }}
        >
          এসিআর-এ আপনাকে স্বাগত!
        </div>
      </div>
    `;
  }

  window.GEMS.components.Dashboard = Dashboard;
})();
