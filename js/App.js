(function () {
  const { useState, useMemo } = React;
  const { html, data, components } = window.GEMS;

  const {
    Sidebar,
    Topbar,
    Dashboard,
    AcrListView,
    AcrFormHeader,
    Step1Medical,
    Step2Officers,
    Step3Personal,
    Step4Evaluation,
    Step5Remarks,
  } = components;

  // The pre-seeded evaluated record has only a total (92), so fill in the
  // details needed to open it in the form.
  const getInitialEvaluated = () =>
    (data.INITIAL_EVALUATED || []).map((item) => {
      if (item.scores || item.score !== 92) return item;

      const source =
        (data.INITIAL_INCOMING || []).find((x) => x.id === item.id) || {};
      const scores = {};
      // 17 × 4 + 8 × 3 = 92
      for (let i = 1; i <= 25; i++) {
        scores[i] = i <= 17 ? 4 : 3;
      }

      return {
        email: source.email,
        phone: source.phone,
        medical: source.medical,
        personal: source.personal,
        ...item,
        scores,
        remarks: "",
        remarkType: { commendatory: false, adverse: false },
      };
    });

  function App() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Page navigation: "home" | "review" | "countersign"
    const [activePage, setActivePage] = useState("home");

    // List tab: "incoming" | "evaluated"
    const [activeListTab, setActiveListTab] = useState("incoming");

    const [incomingList, setIncomingList] = useState(
      data.INITIAL_INCOMING || [],
    );
    const [evaluatedList, setEvaluatedList] = useState(getInitialEvaluated);

    const [selectedAcr, setSelectedAcr] = useState(null);
    const [formStep, setFormStep] = useState(1);

    const [scores, setScores] = useState({});
    const [remarks, setRemarks] = useState("");
    const [remarkType, setRemarkType] = useState({
      commendatory: false,
      adverse: false,
    });
    const [attachmentFile, setAttachmentFile] = useState(null);

    const [toastMsg, setToastMsg] = useState("");

    // Applies to parts 4 and 5. Parts 1-3 are always read-only.
    const [isReadOnly, setIsReadOnly] = useState(false);

    const notify = (msg) => {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(""), 3000);
    };

    const goToHome = () => {
      setSelectedAcr(null);
      setActivePage("home");
    };

    const goToReview = () => {
      setSelectedAcr(null);
      setActivePage("review");
    };

    const goToCountersign = () => {
      setSelectedAcr(null);
      setActivePage("countersign");
    };

    const openAcrForm = (acr, { readOnly = false } = {}) => {
      setSelectedAcr(acr);
      setIsReadOnly(readOnly);
      setActivePage("review");
      setFormStep(1);

      if (readOnly) {
        // Load the submitted data
        setScores({ ...(acr.scores || {}) });
        setRemarks(acr.remarks || "");
        setRemarkType(
          acr.remarkType || { commendatory: false, adverse: false },
        );
        setAttachmentFile(acr.attachmentFile || null);
        return;
      }

      // const initialScores = {};
      // for (let i = 1; i <= 25; i++) {
      //   initialScores[i] = 4;
      // }

      setScores({});
      setRemarks("");
      setRemarkType({
        commendatory: false,
        adverse: false,
      });
      setAttachmentFile(null);
    };

    const totalScore = useMemo(
      () =>
        Object.values(scores).reduce((sum, val) => sum + (Number(val) || 0), 0),
      [scores],
    );

    const handleFinalSubmit = (payload = {}) => {
      if (!selectedAcr) return;

      const completed = {
        ...selectedAcr,
        status: "প্রতিস্বাক্ষরকারীর মূল্যায়নাধীন",
        evalDate: "১৩/১২/২০২৬",
        evalTime: "১২:১৫ পিএম",
        score: totalScore,
        scores,
        remarks: payload.remarks !== undefined ? payload.remarks : remarks,
        remarkType:
          payload.remarkType !== undefined ? payload.remarkType : remarkType,
        attachmentFile,
      };

      setIncomingList((prev) =>
        prev.filter(
          (x) => x.id !== selectedAcr.id || x.year !== selectedAcr.year,
        ),
      );

      setEvaluatedList((prev) => [
        completed,
        ...prev.filter(
          (x) => x.id !== completed.id || x.year !== completed.year,
        ),
      ]);

      setSelectedAcr(null);
      setFormStep(1);
      setActivePage("review");
      setActiveListTab("evaluated");

      notify("এসিআর সফলভাবে মূল্যায়ন ও প্রেরণ করা হয়েছে!");
    };

    const stepTabs = [
      { step: 1, label: "১ম অংশ" },
      { step: 2, label: "২য় অংশ" },
      { step: 3, label: "৩য় অংশ" },
      { step: 4, label: "৪র্থ অংশ" },
      { step: 5, label: "৫ম অংশ" },
    ];

    const renderFallbackDashboard = () => html`
      <div
        className="d-flex flex-column align-items-center justify-content-center text-center"
        style=${{ minHeight: "calc(100vh - 140px)" }}
      >
        <div
          className="fw-bold"
          style=${{ fontSize: "15px", color: "#2d3748" }}
        >
          এসিআর-এ আপনাকে স্বাগত!
        </div>
      </div>
    `;

    return html`
      <div className="d-flex gems-app-shell">
        ${toastMsg &&
        html`
          <div
            className="position-fixed top-0 end-0 p-3"
            style=${{ zIndex: 1080 }}
          >
            <div
              className="toast show align-items-center text-bg-success border-0"
            >
              <div className="d-flex">
                <div className="toast-body">${toastMsg}</div>
                <button
                  type="button"
                  className="btn-close btn-close-white me-2 m-auto"
                  onClick=${() => setToastMsg("")}
                ></button>
              </div>
            </div>
          </div>
        `}

        <${Sidebar}
          collapsed=${sidebarCollapsed}
          activePage=${activePage}
          onToggle=${() => setSidebarCollapsed((prev) => !prev)}
          onGoHome=${goToHome}
          onGoReview=${goToReview}
          onGoCountersign=${goToCountersign}
        />

        <div className="flex-grow-1 d-flex flex-column h-100 overflow-hidden">
          <${Topbar} pendingCount=${incomingList.length} onGoHome=${goToHome} />

          <main className="p-4 gems-scroll-body">
            ${activePage === "home" &&
            (typeof Dashboard === "function"
              ? html`<${Dashboard} />`
              : renderFallbackDashboard())}
            ${activePage === "review" &&
            !selectedAcr &&
            html`
              <${AcrListView}
                activeTab=${activeListTab}
                onTabChange=${setActiveListTab}
                incomingList=${incomingList}
                evaluatedList=${evaluatedList}
                onSelectAcr=${openAcrForm}
              />
            `}
            ${activePage === "countersign" &&
            html`
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-2">
                    প্রতিস্বাক্ষরকারীর পর্যালোচনা
                  </h5>
                  <p className="text-muted small mb-0">
                    এই মেনুর কার্যক্রম পরবর্তীতে যুক্ত করা হবে।
                  </p>
                </div>
              </div>
            `}
            ${activePage === "review" &&
            selectedAcr &&
            html`
              <div>
                <div
                  className="d-flex justify-content-between align-items-center mb-3 no-print"
                >
                  <button
                    className="btn btn-link text-decoration-none text-dark fw-bold p-0"
                    onClick=${() => setSelectedAcr(null)}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    এসিআর আবেদন ফর্ম
                  </button>

                  ${formStep === 5 &&
                  html`
                    <button
                      className="btn btn-sm btn-primary"
                      onClick=${() => window.print()}
                    >
                      <i className="bi bi-printer me-1"></i>
                      প্রিন্ট
                    </button>
                  `}
                </div>

                <${AcrFormHeader} acr=${selectedAcr} />

                <div className="card border-0 shadow-sm">
                  <div
                    className="card-header bg-white border-bottom pt-2 pb-0 no-print"
                  >
                    <ul className="nav nav-tabs gems-tabs">
                      ${stepTabs.map(
                        (tab) => html`
                          <li className="nav-item" key=${tab.step}>
                            <button
                              className=${`nav-link ${
                                formStep === tab.step ? "active" : ""
                              }`}
                              onClick=${() => setFormStep(tab.step)}
                            >
                              ${tab.label}
                            </button>
                          </li>
                        `,
                      )}
                    </ul>
                  </div>

                  <div className="card-body p-4">
                    ${formStep === 1 &&
                    html`
                      <${Step1Medical}
                        acr=${selectedAcr}
                        isReadOnly=${true}
                        onNext=${() => setFormStep(2)}
                      />
                    `}
                    ${formStep === 2 &&
                    html`
                      <${Step2Officers}
                        acr=${selectedAcr}
                        isReadOnly=${true}
                        onPrev=${() => setFormStep(1)}
                        onNext=${() => setFormStep(3)}
                      />
                    `}
                    ${formStep === 3 &&
                    html`
                      <${Step3Personal}
                        acr=${selectedAcr}
                        isReadOnly=${true}
                        onPrev=${() => setFormStep(2)}
                        onNext=${() => setFormStep(4)}
                      />
                    `}
                    ${formStep === 4 &&
                    html`
                      <${Step4Evaluation}
                        scores=${scores}
                        totalScore=${totalScore}
                        isReadOnly=${isReadOnly}
                        onScoreSelect=${(idx, val) =>
                          setScores((prev) => ({
                            ...prev,
                            [idx]: val,
                          }))}
                        onBulkSelect=${(val) => {
                          const updated = {};
                          for (let i = 1; i <= 25; i++) {
                            updated[i] = val;
                          }
                          setScores(updated);
                        }}
                        onSaveDraft=${() => notify("খসড়া সংরক্ষণ করা হয়েছে")}
                        onPrev=${() => setFormStep(3)}
                        onNext=${() => setFormStep(5)}
                      />
                    `}
                    ${formStep === 5 &&
                    html`
                      <${Step5Remarks}
                        acr=${selectedAcr}
                        totalScore=${totalScore}
                        remarks=${remarks}
                        remarkType=${remarkType}
                        attachmentFile=${attachmentFile}
                        isReadOnly=${isReadOnly}
                        onRemarksChange=${setRemarks}
                        onRemarkTypeChange=${setRemarkType}
                        onAttachmentChange=${setAttachmentFile}
                        onSaveDraft=${() => notify("তথ্য সংরক্ষণ করা হয়েছে")}
                        onPrev=${() => setFormStep(4)}
                        onSubmit=${handleFinalSubmit}
                      />
                    `}
                  </div>
                </div>
              </div>
            `}
          </main>
        </div>
      </div>
    `;
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(html`<${App} />`);
})();
