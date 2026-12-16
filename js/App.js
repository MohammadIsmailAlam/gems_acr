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

  const isSameAcr = (a, b) =>
    Boolean(a && b) &&
    String(a.id) === String(b.id) &&
    String(a.year) === String(b.year);

  const upsertByAcr = (list, item) => [
    item,
    ...list.filter((x) => !isSameAcr(x, item)),
  ];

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

    // Separate tab state per menu so switching menus preserves each menu's active tab
    const [reviewTab, setReviewTab] = useState("incoming");
    const [countersignTab, setCountersignTab] = useState("incoming");

    // Reporting officer (অনুবেদনকারী) lists
    const [reviewIncomingList, setReviewIncomingList] = useState(
      data.INITIAL_INCOMING || [],
    );
    const [reviewEvaluatedList, setReviewEvaluatedList] = useState([]);

    // Countersigning officer (প্রতিস্বাক্ষরকারী) lists:
    // Initial sample data starts in প্রতিস্বাক্ষরকারীর পর্যালোচনাধীন এসিআরসমূহ -> আগত এসিআর
    const [countersignIncomingList, setCountersignIncomingList] = useState(
      data.INITIAL_EVALUATED || [],
    );
    const [countersignEvaluatedList, setCountersignEvaluatedList] = useState(
      [],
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

    const [toastMsg, setToastMsg] = useState(null);

    const isCountersignMode = activePage === "countersign";
    const activeListTab = isCountersignMode ? countersignTab : reviewTab;
    const setActiveListTab = isCountersignMode
      ? setCountersignTab
      : setReviewTab;

    const notify = (msg, type = "success") => {
      console.log("Toast type:", type);

      setToastMsg({
        message: msg,
        type,
      });

      setTimeout(() => setToastMsg(null), 3000);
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
      setActivePage("countersign");
    };

    const openAcrForm = (acr, options = {}) => {
      setSelectedAcr(acr);
      setFormStep(1);

      // Determine the target page, even when navigation happens
      // from a different page.
      const targetMode =
        options.mode === "countersign"
          ? "countersign"
          : options.mode === "review"
            ? "review"
            : activePage;

      const targetTab =
        options.tab ||
        (targetMode === "countersign" ? countersignTab : reviewTab);

      const shouldBeReadOnly =
        targetMode === "countersign"
          ? targetTab === "evaluated"
          : Boolean(options.readOnly);

      setFormReadOnly(shouldBeReadOnly);

      const loadedScores =
        acr && acr.scores && typeof acr.scores === "object"
          ? { ...acr.scores }
          : {};

      setScores(loadedScores);

      const loadedTotal =
        acr &&
        typeof acr.score === "number" &&
        Object.keys(loadedScores).length === 0
          ? acr.score
          : Object.values(loadedScores).reduce(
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
          ? {
              ...createEmptyCountersign(loadedTotal),
              ...acr.countersignData,
            }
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

      const evaluatedRecord = {
        ...selectedAcr,
        status: "প্রতিস্বাক্ষরকারীর মূল্যায়নাধীন",
        evalDate: selectedAcr.evalDate || "১৪/১২/২০২৬",
        evalTime: selectedAcr.evalTime || "০৪:০১ পিএম",
        score: totalScore,
        scores: { ...scores },
        remarks: nextRemarks,
        remarkType: {
          commendatory: Boolean(nextRemarkType && nextRemarkType.commendatory),
          adverse: Boolean(nextRemarkType && nextRemarkType.adverse),
        },
        attachmentFile: nextAttachment,
      };

      const incomingForCountersign = {
        ...evaluatedRecord,
        status: "প্রতিস্বাক্ষরকারীর মূল্যায়নাধীন",
        countersignData: createEmptyCountersign(totalScore),
      };

      setReviewIncomingList((prev) =>
        prev.filter((x) => !isSameAcr(x, selectedAcr)),
      );

      setReviewEvaluatedList((prev) => upsertByAcr(prev, evaluatedRecord));

      setCountersignEvaluatedList((prev) =>
        prev.filter((x) => !isSameAcr(x, selectedAcr)),
      );

      setCountersignIncomingList((prev) =>
        upsertByAcr(prev, incomingForCountersign),
      );

      setSelectedAcr(null);
      setFormStep(1);
      setFormReadOnly(false);
      setAttachmentFile(null);

      // Navigate to Reporting Officer's incoming ACR list
      setActivePage("review");
      setReviewTab("incoming");

      notify("এসিআর সফলভাবে মূল্যায়ন ও প্রেরণ করা হয়েছে!");
    };

    const handleCountersignSubmit = (payload = {}) => {
      if (!selectedAcr) return;

      const mergedCountersign = {
        ...countersignData,
        ...payload,
      };

      const finalized = {
        ...selectedAcr,
        scores: { ...scores },
        score: totalScore,
        remarks,
        remarkType: {
          commendatory: Boolean(remarkType && remarkType.commendatory),
          adverse: Boolean(remarkType && remarkType.adverse),
        },
        attachmentFile,
        status: "ডোসিয়ার সংরক্ষণকারীর বিবেচনাধীন",
        countersignDate: "১৪/১২/২০২৬",
        countersignTime: "০৪:০১ পিএম",
        countersignData: mergedCountersign,
      };

      setCountersignIncomingList((prev) =>
        prev.filter((x) => !isSameAcr(x, selectedAcr)),
      );
      setCountersignEvaluatedList((prev) => upsertByAcr(prev, finalized));

      setSelectedAcr(null);
      setFormStep(1);
      setFormReadOnly(false);
      setActivePage("countersign");
      setCountersignTab("evaluated");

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

    const listPageTitle = isCountersignMode
      ? "প্রতিস্বাক্ষরকারীর পর্যালোচনাধীন এসিআরসমূহ"
      : "অনুবেদনকারীর পর্যালোচনাধীন এসিআরসমূহ";

    const currentIncomingList = isCountersignMode
      ? countersignIncomingList
      : reviewIncomingList;
    const currentEvaluatedList = isCountersignMode
      ? countersignEvaluatedList
      : reviewEvaluatedList;

    const topbarPendingCount =
      reviewIncomingList.length + countersignIncomingList.length;

    // Steps 1–5 are always read-only in countersign mode; Step 6 is editable unless already evaluated
    const stepsOneToFiveReadOnly = isCountersignMode ? true : formReadOnly;
    const stepSixReadOnly = isCountersignMode
      ? formReadOnly || countersignTab === "evaluated"
      : true;

    const handlePrint = () => {
      const pdfUrl =
        !isCountersignMode && formStep === 5
          ? "./assets/acrRio.pdf"
          : isCountersignMode && formStep === 6
            ? "./assets/acrCso.pdf"
            : null;

      if (pdfUrl) {
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
      }
    };

    const hasAllEvaluationScores = () => {
      const personalItems = data.CRITERIA_PERSONAL || [];
      const performanceItems = data.CRITERIA_PERFORMANCE || [];

      const allIndices = [
        ...personalItems.map((_, idx) => 1 + idx),
        ...performanceItems.map((_, idx) => 1 + personalItems.length + idx),
      ];

      return (
        allIndices.length > 0 &&
        allIndices.every((qNum) => [1, 2, 3, 4].includes(Number(scores[qNum])))
      );
    };

    const handleNotificationClick = (notification) => {
      if (notification.type === "rio") {
        const firstAcr = reviewIncomingList[0];

        if (!firstAcr) {
          notify("অনুবেদনকারীর পর্যালোচনাধীন কোনো এসিআর নেই", "warning");
          return;
        }

        setActivePage("review");
        setReviewTab("incoming");

        openAcrForm(firstAcr, {
          mode: "review",
          tab: "incoming",
        });
      } else if (notification.type === "cso") {
        const firstAcr = countersignIncomingList[0];

        if (!firstAcr) {
          notify("প্রতিস্বাক্ষরকারীর পর্যালোচনাধীন কোনো এসিআর নেই", "warning");
          return;
        }

        setActivePage("countersign");
        setCountersignTab("incoming");

        openAcrForm(firstAcr, {
          mode: "countersign",
          tab: "incoming",
        });
      }
    };

    return html`
      <div className="d-flex gems-app-shell">
        ${toastMsg &&
        html`
          <div
            className="position-fixed top-0 end-0 p-3"
            style=${{ zIndex: 1080, minWidth: "280px" }}
          >
            <div
              className=${`toast show align-items-center border-0 shadow ${
                toastMsg.type === "warning"
                  ? "text-bg-warning"
                  : "text-bg-success"
              }`}
              role="alert"
            >
              <div className="d-flex">
                <div className="toast-body">${toastMsg.message}</div>

                <button
                  type="button"
                  className="btn-close me-2 m-auto"
                  onClick=${() => setToastMsg(null)}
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
          <${Topbar}
            pendingCount=${2}
            onGoHome=${goToHome}
            onNotificationClick=${handleNotificationClick}
          />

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
                incomingList=${currentIncomingList}
                evaluatedList=${currentEvaluatedList}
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
                    type="button"
                    className="btn btn-link text-decoration-none text-dark fw-bold p-0"
                    onClick=${() => {
                      setSelectedAcr(null);
                      setFormReadOnly(false);
                    }}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    এসিআর আবেদন ফর্ম
                  </button>

                  ${((!isCountersignMode && formStep === 5) ||
                    (isCountersignMode && formStep === 6)) &&
                  html`
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick=${handlePrint}
                    >
                      <i className="bi bi-printer me-1"></i>
                      প্রিন্ট
                    </button>
                  `}
                </div>

                <${AcrFormHeader}
                  acr=${selectedAcr}
                  isCountersignMode=${isCountersignMode}
                  formStep=${formStep}
                />

                <div className="card border-0 shadow-sm">
                  <div
                    className="card-header bg-white border-bottom pt-2 pb-0 no-print"
                  >
                    <ul className="nav nav-tabs gems-tabs">
                      ${stepTabs.map(
                        (tab) => html`
                          <li className="nav-item" key=${tab.step}>
                            <button
                              type="button"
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
                        isReadOnly=${stepsOneToFiveReadOnly}
                        onNext=${() => setFormStep(2)}
                      />
                    `}
                    ${formStep === 2 &&
                    html`
                      <${Step2Officers}
                        acr=${selectedAcr}
                        isReadOnly=${stepsOneToFiveReadOnly}
                        onPrev=${() => setFormStep(1)}
                        onNext=${() => setFormStep(3)}
                      />
                    `}
                    ${formStep === 3 &&
                    html`
                      <${Step3Personal}
                        acr=${selectedAcr}
                        isReadOnly=${stepsOneToFiveReadOnly}
                        onPrev=${() => setFormStep(2)}
                        onNext=${() => setFormStep(4)}
                      />
                    `}
                    ${formStep === 4 &&
                    html`
                      <${Step4Evaluation}
                        scores=${scores}
                        totalScore=${totalScore}
                        isReadOnly=${stepsOneToFiveReadOnly}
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
                        notify=${notify}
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
                        isReadOnly=${stepsOneToFiveReadOnly}
                        showNext=${isCountersignMode}
                        hasAllEvaluationScores=${hasAllEvaluationScores()}
                        onRemarksChange=${setRemarks}
                        onRemarkTypeChange=${setRemarkType}
                        onAttachmentChange=${setAttachmentFile}
                        onSaveDraft=${() => notify("তথ্য সংরক্ষণ করা হয়েছে")}
                        onPrev=${() => setFormStep(4)}
                        onNext=${() => setFormStep(6)}
                        onSubmit=${handleFinalSubmit}
                        notify=${notify}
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
                        isReadOnly=${stepSixReadOnly}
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
