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
    Step6Countersign,
  } = components;

  const createEmptyCountersign = (score = 0) => ({
    agreement: "",
    sameOfficerReason: "",
    adverseRemark: "",
    givenMarksBn: data.toBnDigits
      ? data.toBnDigits(score)
      : String(score || ""),
    givenMarksWords:
      typeof data.numberToBengaliWords === "function"
        ? String(data.numberToBengaliWords(score) || "")
            .replace(/[0-9০-৯()\-–—:]/g, " ")
            .replace(/\s+/g, " ")
            .trim()
        : "",
    attachmentFile: null,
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
    const [evaluatedList, setEvaluatedList] = useState(
      data.INITIAL_EVALUATED || [],
    );

    const [selectedAcr, setSelectedAcr] = useState(null);
    const [formStep, setFormStep] = useState(1);
    const [formReadOnly, setFormReadOnly] = useState(false);

    const [scores, setScores] = useState({});
    const [remarks, setRemarks] = useState("");
    const [remarkType, setRemarkType] = useState({
      commendatory: false,
      adverse: false,
    });
    const [attachmentFile, setAttachmentFile] = useState(null);
    const [countersignData, setCountersignData] = useState(
      createEmptyCountersign(0),
    );

    const [toastMsg, setToastMsg] = useState("");

    const isReadOnly = true;
    const isCountersignMode = activePage === "countersign";

    const notify = (msg) => {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(""), 3000);
    };

    const goToHome = () => {
      setSelectedAcr(null);
      setFormReadOnly(false);
      setActivePage("home");
    };

    const goToReview = () => {
      setSelectedAcr(null);
      setFormReadOnly(false);
      setActivePage("review");
    };

    const goToCountersign = () => {
      setSelectedAcr(null);
      setFormReadOnly(false);
      setActiveListTab("incoming");
      setActivePage("countersign");
    };

    const openAcrForm = (acr, options = {}) => {
      setSelectedAcr(acr);
      setFormStep(1);

      const shouldBeReadOnly = isCountersignMode
        ? activeListTab === "evaluated"
        : Boolean(options.readOnly);

      setFormReadOnly(shouldBeReadOnly);

      const loadedScores =
        acr && acr.scores && typeof acr.scores === "object"
          ? { ...acr.scores }
          : {};
      setScores(loadedScores);

      const loadedTotal = Object.values(loadedScores).reduce(
        (sum, val) => sum + (Number(val) || 0),
        0,
      );

      setRemarks((acr && acr.remarks) || "");
      setRemarkType(
        acr && acr.remarkType
          ? {
              commendatory: Boolean(acr.remarkType.commendatory),
              adverse: Boolean(acr.remarkType.adverse),
            }
          : {
              commendatory: false,
              adverse: false,
            },
      );
      setAttachmentFile((acr && acr.attachmentFile) || null);
      setCountersignData(
        acr && acr.countersignData
          ? { ...createEmptyCountersign(loadedTotal), ...acr.countersignData }
          : createEmptyCountersign(loadedTotal),
      );
    };

    const totalScore = useMemo(
      () =>
        Object.values(scores).reduce((sum, val) => sum + (Number(val) || 0), 0),
      [scores],
    );

    const handleFinalSubmit = (payload = {}) => {
      if (!selectedAcr) return;

      const nextRemarks =
        payload.remarks !== undefined ? payload.remarks : remarks;
      const nextRemarkType =
        payload.remarkType !== undefined ? payload.remarkType : remarkType;
      const nextAttachment =
        payload.attachmentFile !== undefined
          ? payload.attachmentFile
          : attachmentFile;

      const completed = {
        ...selectedAcr,
        status: "প্রতিস্বাক্ষরকারীর মূল্যায়নাধীন",
        evalDate: "১৪/১২/২০২৬",
        evalTime: "০৪:০১ পিএম",
        score: totalScore,
        scores: { ...scores },
        remarks: nextRemarks,
        remarkType: {
          commendatory: Boolean(nextRemarkType && nextRemarkType.commendatory),
          adverse: Boolean(nextRemarkType && nextRemarkType.adverse),
        },
        attachmentFile: nextAttachment,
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
      setFormReadOnly(false);
      setAttachmentFile(null);
      setActivePage("review");
      setActiveListTab("evaluated");

      notify("এসিআর সফলভাবে মূল্যায়ন ও প্রেরণ করা হয়েছে!");
    };

    const handleCountersignSubmit = (payload = {}) => {
      if (!selectedAcr) return;

      const finalized = {
        ...selectedAcr,
        status: "প্রতিস্বাক্ষর সম্পন্ন",
        countersignDate: "১৪/১২/২০২৬",
        countersignTime: "০৪:০১ পিএম",
        countersignData: {
          ...countersignData,
          ...payload,
        },
      };

      setIncomingList((prev) =>
        prev.filter(
          (x) => x.id !== selectedAcr.id || x.year !== selectedAcr.year,
        ),
      );

      setEvaluatedList((prev) => [
        finalized,
        ...prev.filter(
          (x) => x.id !== finalized.id || x.year !== finalized.year,
        ),
      ]);

      setSelectedAcr(null);
      setFormStep(1);
      setFormReadOnly(false);
      setActivePage("countersign");
      setActiveListTab("evaluated");

      notify("প্রতিস্বাক্ষরকারীর মূল্যায়ন সফলভাবে প্রেরণ করা হয়েছে!");
    };

    const stepTabs = isCountersignMode
      ? [
          { step: 1, label: "১ম অংশ" },
          { step: 2, label: "২য় অংশ" },
          { step: 3, label: "৩য় অংশ" },
          { step: 4, label: "৪র্থ অংশ" },
          { step: 5, label: "৫ম অংশ" },
          { step: 6, label: "৬ষ্ঠ অংশ" },
        ]
      : [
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

    const isListView =
      (activePage === "review" || activePage === "countersign") && !selectedAcr;
    const isFormView =
      (activePage === "review" || activePage === "countersign") &&
      Boolean(selectedAcr);

    const listPageTitle =
      activePage === "countersign"
        ? "প্রতিস্বাক্ষরকারীর পর্যালোচনাধীন এসিআরসমূহ"
        : "অনুবেদনকারীর পর্যালোচনাধীন এসিআরসমূহ";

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
            ${isListView &&
            html`
              <${AcrListView}
                pageTitle=${listPageTitle}
                activeTab=${activeListTab}
                onTabChange=${setActiveListTab}
                incomingList=${incomingList}
                evaluatedList=${evaluatedList}
                onSelectAcr=${openAcrForm}
              />
            `}
            ${isFormView &&
            html`
              <div>
                <div
                  className="d-flex justify-content-between align-items-center mb-3 no-print"
                >
                  <button
                    className="btn btn-link text-decoration-none text-dark fw-bold p-0"
                    onClick=${() => {
                      setSelectedAcr(null);
                      setFormReadOnly(false);
                    }}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    এসিআর আবেদন ফর্ম
                  </button>

                  ${(formStep === 5 || formStep === 6) &&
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
                        isReadOnly=${isCountersignMode ? true : formReadOnly}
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
                        isReadOnly=${isCountersignMode ? true : formReadOnly}
                        onRemarksChange=${setRemarks}
                        onRemarkTypeChange=${setRemarkType}
                        onAttachmentChange=${setAttachmentFile}
                        onSaveDraft=${() => notify("তথ্য সংরক্ষণ করা হয়েছে")}
                        onPrev=${() => setFormStep(4)}
                        onNext=${() => setFormStep(6)}
                        onSubmit=${handleFinalSubmit}
                      />
                    `}
                    ${formStep === 6 &&
                    isCountersignMode &&
                    typeof Step6Countersign === "function" &&
                    html`
                      <${Step6Countersign}
                        acr=${selectedAcr}
                        totalScore=${totalScore}
                        countersignData=${countersignData}
                        isReadOnly=${formReadOnly}
                        onChange=${setCountersignData}
                        onSaveDraft=${() =>
                          notify("৬ষ্ঠ অংশের খসড়া সংরক্ষণ করা হয়েছে")}
                        onSubmit=${handleCountersignSubmit}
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
