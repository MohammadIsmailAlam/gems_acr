(function () {
  const { useState, useMemo } = React;
  const { html, data, components } = window.GEMS;

  const {
    Sidebar,
    Topbar,
    AcrListView,
    AcrFormHeader,
    Step1Medical,
    Step2Officers,
    Step3Personal,
    Step4Evaluation,
    Step5Remarks,
  } = components;

  function App() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeListTab, setActiveListTab] = useState("incoming");
    const [incomingList, setIncomingList] = useState(data.INITIAL_INCOMING);
    const [evaluatedList, setEvaluatedList] = useState(data.INITIAL_EVALUATED);

    const [selectedAcr, setSelectedAcr] = useState(null);
    const [formStep, setFormStep] = useState(1);
    const [scores, setScores] = useState({});
    const [remarks, setRemarks] = useState("");

    const [remarkType, setRemarkType] = useState({
      commendatory: false,
      adverse: false,
    });

    const [toastMsg, setToastMsg] = useState("");

    // Read-only mode: all form inputs disabled
    const isReadOnly = true;

    const notify = (msg) => {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(""), 3000);
    };

    const openAcrForm = (acr) => {
      setSelectedAcr(acr);
      setFormStep(1);

      const initialScores = {};

      for (let i = 1; i <= 25; i++) {
        initialScores[i] = 4;
      }

      setScores(initialScores);
      setRemarks("");

      setRemarkType({
        commendatory: false,
        adverse: false,
      });
    };

    const totalScore = useMemo(
      () =>
        Object.values(scores).reduce((sum, val) => sum + (Number(val) || 0), 0),
      [scores],
    );

    const handleFinalSubmit = () => {
      if (isReadOnly) return;

      const completed = {
        ...selectedAcr,
        status: "প্রতিস্বাক্ষরকারীর মূল্যায়নাধীন",
        evalDate: "১৩/১২/২০২৬",
        evalTime: "১২:১৫ পিএম",
        score: totalScore,
      };

      setIncomingList((prev) =>
        prev.filter(
          (x) => x.id !== selectedAcr.id || x.year !== selectedAcr.year,
        ),
      );

      setEvaluatedList((prev) => [completed, ...prev]);

      setSelectedAcr(null);
      setActiveListTab("evaluated");

      notify("এসিআর সফলভাবে মূল্যায়ন ও প্রেরণ করা হয়েছে!");
    };

    const stepTabs = [
      { step: 1, label: "১ম অংশ" },
      { step: 2, label: "২য় অংশ" },
      { step: 3, label: "৩য় অংশ" },
      { step: 4, label: "৪র্থ অংশ" },
      { step: 5, label: "৫ম অংশ" },
    ];

    return html`
      <div className="d-flex">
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
          onToggle=${() => setSidebarCollapsed(!sidebarCollapsed)}
          onGoHome=${() => setSelectedAcr(null)}
        />

        <div className="flex-grow-1 d-flex flex-column min-vh-100">
          <${Topbar}
            pendingCount=${incomingList.length}
            onGoHome=${() => setSelectedAcr(null)}
          />

          <main className="p-4 flex-grow-1">
            ${!selectedAcr
              ? html`
                  <${AcrListView}
                    activeTab=${activeListTab}
                    onTabChange=${setActiveListTab}
                    incomingList=${incomingList}
                    evaluatedList=${evaluatedList}
                    onSelectAcr=${openAcrForm}
                  />
                `
              : html`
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
                            isReadOnly=${isReadOnly}
                            onNext=${() => setFormStep(2)}
                          />
                        `}
                        ${formStep === 2 &&
                        html`
                          <${Step2Officers}
                            acr=${selectedAcr}
                            isReadOnly=${isReadOnly}
                            onPrev=${() => setFormStep(1)}
                            onNext=${() => setFormStep(3)}
                          />
                        `}
                        ${formStep === 3 &&
                        html`
                          <${Step3Personal}
                            acr=${selectedAcr}
                            isReadOnly=${isReadOnly}
                            onPrev=${() => setFormStep(2)}
                            onNext=${() => setFormStep(4)}
                          />
                        `}
                        ${formStep === 4 &&
                        html`
                          <${Step4Evaluation}
                            scores=${scores}
                            totalScore=${totalScore}
                            onScoreSelect=${(idx, val) =>
                              setScores((prev) => ({ ...prev, [idx]: val }))}
                            onBulkSelect=${(val) => {
                              const updated = {};
                              for (let i = 1; i <= 25; i++) updated[i] = val;
                              setScores(updated);
                            }}
                            onSaveDraft=${() =>
                              notify("খসড়া সংরক্ষণ করা হয়েছে")}
                            onPrev=${() => setFormStep(3)}
                            onNext=${() => setFormStep(5)}
                          />
                        `}
                        ${formStep === 5 &&
                        html`
                          <${Step5Remarks}
                            acr=${selectedAcr}
                            remarks=${remarks}
                            remarkType=${remarkType}
                            isReadOnly=${isReadOnly}
                            onRemarksChange=${setRemarks}
                            onRemarkTypeChange=${setRemarkType}
                            onSaveDraft=${() =>
                              !isReadOnly && notify("তথ্য সংরক্ষণ করা হয়েছে")}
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
