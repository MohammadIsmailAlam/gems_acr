(function () {
  const { html } = window.GEMS;

  function Step5Remarks({
    acr,
    totalScore = 0,
    remarks = "",
    remarkType = { commendatory: false, adverse: false },
    attachmentFile = null,
    isReadOnly = false,
    showNext = false,
    onRemarksChange,
    onRemarkTypeChange,
    onAttachmentChange,
    onSaveDraft,
    onPrev,
    onNext,
    onSubmit,
    hasAllEvaluationScores = false,
    notify,
  }) {
    const [errors, setErrors] = React.useState({
      remarks: "",
      remarkType: "",
      attachment: "",
    });

    const [showConfirmModal, setShowConfirmModal] = React.useState(false);
    const [password, setPassword] = React.useState("");
    const [showPassword, setShowPassword] = React.useState(false);
    const [passwordError, setPasswordError] = React.useState("");

    const isBelowThreshold = Number(totalScore) < 70;

    const officer = window.GEMS.data.RIO_SIGNATORY;

    React.useEffect(() => {
      if (isReadOnly) return;
      if (isBelowThreshold && !(remarkType && remarkType.adverse)) {
        if (typeof onRemarkTypeChange === "function") {
          onRemarkTypeChange({ commendatory: false, adverse: true });
        }
      }
    }, [isBelowThreshold, isReadOnly, remarkType, onRemarkTypeChange]);

    const attachmentUrl = React.useMemo(
      () => (attachmentFile ? URL.createObjectURL(attachmentFile) : ""),
      [attachmentFile],
    );

    React.useEffect(
      () => () => {
        if (attachmentUrl) URL.revokeObjectURL(attachmentUrl);
      },
      [attachmentUrl],
    );

    const hasRemarksText = String(remarks || "").trim().length > 0;
    const isAdverseSelected = Boolean(
      (remarkType && remarkType.adverse) || (!isReadOnly && isBelowThreshold),
    );
    const isCommendatorySelected = Boolean(
      remarkType && remarkType.commendatory && !isBelowThreshold,
    );

    const clearError = (field) => {
      setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
    };

    const handleRemarksInput = (val) => {
      if (isReadOnly) return;
      onRemarksChange(val);
      if (val.trim()) {
        clearError("remarks");
      } else {
        clearError("remarkType");
      }
    };

    const handleCheckboxToggle = (key, checked) => {
      if (isReadOnly) return;

      if (isBelowThreshold && key === "adverse" && !checked) {
        return;
      }

      const nextType = checked
        ? {
            commendatory: key === "commendatory",
            adverse: key === "adverse",
          }
        : {
            commendatory: false,
            adverse: isBelowThreshold,
          };

      onRemarkTypeChange(nextType);

      if (nextType.commendatory || nextType.adverse) {
        clearError("remarkType");
      }
      if (!nextType.adverse) {
        clearError("attachment");
        clearError("remarks");
      }
    };

    const handleFileChange = (e) => {
      const file =
        e.target.files && e.target.files[0] ? e.target.files[0] : null;
      onAttachmentChange(file);
      if (file) {
        clearError("attachment");
      }
    };

    const validateFields = () => {
      const nextErrors = { remarks: "", remarkType: "", attachment: "" };

      if (isAdverseSelected && !hasRemarksText) {
        nextErrors.remarks = "বিরূপ মন্তব্যের ক্ষেত্রে মন্তব্য লেখা আবশ্যক";
      }

      if (hasRemarksText && !isCommendatorySelected && !isAdverseSelected) {
        nextErrors.remarkType = "মন্তব্যের ধরন নির্বাচন করুন";
      }

      if (isAdverseSelected && !attachmentFile) {
        nextErrors.attachment =
          "বিরূপ মন্তব্যের ক্ষেত্রে দালিলিক তথ্যপ্রমাণ সংযুক্ত করা আবশ্যক";
      }

      setErrors(nextErrors);
      return (
        !nextErrors.remarks && !nextErrors.remarkType && !nextErrors.attachment
      );
    };

    const handleDraftSave = () => {
      if (!validateFields()) return;
      if (typeof onSaveDraft === "function") {
        onSaveDraft({
          remarks,
          remarkType,
          attachmentFile,
        });
      }
    };

    const handleOpenConfirmModal = () => {
      if (!hasAllEvaluationScores) {
        notify("৪র্থ অংশে মূল্যায়নের নম্বর প্রদান আবশ্যক", "warning");
        return;
      }

      if (!validateFields()) return;

      setPassword("");
      setShowPassword(false);
      setPasswordError("");
      setShowConfirmModal(true);
    };

    const handleCloseConfirmModal = () => {
      setShowConfirmModal(false);
      setPassword("");
      setShowPassword(false);
      setPasswordError("");
    };

    const handleConfirmSubmit = (e) => {
      if (e && typeof e.preventDefault === "function") {
        e.preventDefault();
      }

      if (!String(password || "").trim()) {
        setPasswordError("অনুগ্রহ করে আপনার পাসওয়ার্ড লিখুন");
        return;
      }

      setPasswordError("");
      setShowConfirmModal(false);

      if (typeof onSubmit === "function") {
        onSubmit({
          remarks,
          remarkType,
          attachmentFile,
          password,
        });
      }
    };

    return html`
      <div>
        <div className="mb-3">
          <label className="form-label">
            ৪র্থ অংশে বর্ণিত হয়নি এমন বিষয়ে মন্তব্য (যদি থাকে) :
            ${!isReadOnly &&
            isAdverseSelected &&
            html`<span className="text-danger ms-1">*</span>`}
          </label>
          <textarea
            className=${`form-control ${
              errors.remarks ? "is-invalid" : ""
            } ${isReadOnly ? "bg-light text-secondary border-0 shadow-none" : ""}`}
            rows="4"
            placeholder=${isReadOnly ? "" : "মন্তব্য লিখুন"}
            value=${remarks}
            readonly=${isReadOnly}
            onChange=${(e) => handleRemarksInput(e.target.value)}
            style=${{
              resize: "none",
              cursor: isReadOnly ? "default" : "text",
            }}
          ></textarea>
          ${errors.remarks &&
          html`
            <div className="invalid-feedback d-block small">
              ${errors.remarks}
            </div>
          `}
        </div>

        <div className="form-check mb-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="commendatory"
            checked=${isCommendatorySelected}
            disabled=${isReadOnly || isBelowThreshold}
            onChange=${(e) =>
              handleCheckboxToggle("commendatory", e.target.checked)}
          />
          <label className="form-check-label" htmlFor="commendatory">
            প্রশংসামূলক মন্তব্য
          </label>
        </div>

        <div className="form-check mb-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="adverse"
            checked=${isAdverseSelected}
            disabled=${isReadOnly || isBelowThreshold}
            onChange=${(e) => handleCheckboxToggle("adverse", e.target.checked)}
          />
          <label className="form-check-label" htmlFor="adverse">
            বিরূপ মন্তব্য
          </label>
        </div>

        ${errors.remarkType &&
        html`
          <div className="text-danger small fw-semibold mb-2">
            ${errors.remarkType}
          </div>
        `}

        <p className="text-muted">
          *(বি. দ্র. : বিরূপ মন্তব্যের ক্ষেত্রে অনুশাসনমালার ৪.৩ নং অনুচ্ছেদ
          অনুসরণপূর্বক সতর্কীকরণ নোটিশসহ দালিলিক তথ্যপ্রমাণ সংযুক্ত করতে হবে)
        </p>

        <div className="mb-4" style=${{ maxWidth: 400 }}>
          <label className="form-label">
            সংযুক্তি
            ${!isReadOnly &&
            isAdverseSelected &&
            html`<span className="text-danger">*</span>`}
          </label>

          ${!isReadOnly &&
          html`
            <div>
              <input
                type="file"
                className=${`form-control form-control-sm ${errors.attachment ? "is-invalid" : ""}`}
                onChange=${handleFileChange}
              />
              <div className="form-text small">ফাইলের সর্বোচ্চ সাইজ ৪ এমবি</div>
            </div>
          `}
          ${attachmentFile
            ? html`
                <a
                  className="small d-block mt-1"
                  href=${attachmentUrl}
                  download=${attachmentFile.name}
                >
                  <i className="bi bi-paperclip me-1"></i>
                  ${attachmentFile.name}
                </a>
              `
            : isReadOnly &&
              html`<div className="small text-muted">কোনো সংযুক্তি নেই</div>`}
          ${errors.attachment &&
          html`
            <div className="invalid-feedback d-block small">
              ${errors.attachment}
            </div>
          `}
        </div>

        <div
          className="d-flex justify-content-between align-items-end mt-5 pt-3"
        >
          <div className="small">তারিখ : <strong>১০/১২/২০২৬</strong></div>
          <div className="text-center small">
            ${isReadOnly &&
            html`
              <div>
                <div className="mb-1">
                  <img
                    src="./assets/abSiddik.png"
                    alt="Sign Img"
                    style=${{
                      width: 150,
                      height: 80,
                      objectFit: "fill",
                    }}
                  />
                </div>

                <div className="text-muted" style=${{ fontSize: "11px" }}>
                  ১৩/১২/২০২৬
                </div>
              </div>
            `}
            <div className="fw-bold">${officer.name}</div>
            <div>${officer.designation}</div>
            <div>${officer.ministry}</div>
            <div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</div>
          </div>
        </div>

        <div className="d-flex justify-content-end mt-4 no-print">
          <div className="d-flex gap-2">
            ${!isReadOnly &&
            html`
              <button
                type="button"
                className="btn btn-warning text-white"
                style=${{ padding: "4px 14px", fontSize: "13px" }}
                onClick=${handleDraftSave}
              >
                সংরক্ষণ করুন
              </button>
              <button
                type="button"
                className="btn btn-primary"
                style=${{ padding: "4px 14px", fontSize: "13px" }}
                onClick=${handleOpenConfirmModal}
              >
                প্রেরণ করুন
              </button>
            `}
            ${showNext &&
            typeof onNext === "function" &&
            html`
              <button
                type="button"
                className="btn btn-primary"
                style=${{ padding: "4px 14px", fontSize: "13px" }}
                onClick=${onNext}
              >
                পরবর্তী
              </button>
            `}
          </div>
        </div>

        ${showConfirmModal &&
        html`
          <div
            className="modal fade show d-block"
            tabindex="-1"
            role="dialog"
            aria-modal="true"
            style=${{ backgroundColor: "rgba(15, 23, 42, 0.45)" }}
            onClick=${handleCloseConfirmModal}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              style=${{ maxWidth: 560 }}
              onClick=${(e) => e.stopPropagation()}
            >
              <form
                className="modal-content border-0 shadow-lg rounded-3 overflow-hidden"
                onSubmit=${handleConfirmSubmit}
              >
                <div
                  className="modal-header border-0 px-4 py-3 d-flex justify-content-between align-items-center w-100"
                  style=${{ backgroundColor: "#f8fafc" }}
                >
                  <h6 className="modal-title fw-bold text-dark mb-0">
                    নিশ্চিতকরণ
                  </h6>
                  <button
                    type="button"
                    className="btn d-flex align-items-center justify-content-center p-0 border-0 flex-shrink-0 ms-auto"
                    aria-label="Close"
                    onClick=${handleCloseConfirmModal}
                    style=${{
                      width: 34,
                      height: 34,
                      minWidth: 34,
                      borderRadius: "8px",
                      backgroundColor: "#fee2e2",
                      color: "#ef4444",
                    }}
                  >
                    <i className="bi bi-x-lg" style=${{ fontSize: "14px" }}></i>
                  </button>
                </div>

                <div className="modal-body px-4 pt-4 pb-3 bg-white">
                  <div className="text-center mb-4">
                    এসিআর প্রেরণ করতে অনুগ্রহপূর্বক আপনার সঠিক পাসওয়ার্ডটি
                    প্রদান করুন
                  </div>

                  <div className="mb-2">
                    <label
                      className="form-label small fw-semibold text-secondary mb-2"
                    >
                      পাসওয়ার্ড <span className="text-danger">*</span>
                    </label>
                    <div
                      className=${`input-group border rounded-2 px-2 py-1 align-items-center ${
                        passwordError
                          ? "border-danger"
                          : "border-secondary border-opacity-50"
                      }`}
                    >
                      <span
                        className="input-group-text bg-transparent border-0 text-secondary pe-2"
                      >
                        <i className="bi bi-key"></i>
                      </span>
                      <input
                        type=${showPassword ? "text" : "password"}
                        className="form-control border-0 shadow-none bg-transparent"
                        placeholder="পাসওয়ার্ড লিখুন"
                        value=${password}
                        onChange=${(e) => {
                          setPassword(e.target.value);
                          if (passwordError) setPasswordError("");
                        }}
                        autofocus
                      />
                      <button
                        type="button"
                        className="btn btn-link text-secondary border-0 text-decoration-none px-2"
                        aria-label=${showPassword
                          ? "পাসওয়ার্ড লুকান"
                          : "পাসওয়ার্ড দেখুন"}
                        onClick=${() => setShowPassword((prev) => !prev)}
                      >
                        <i
                          className=${`bi ${
                            showPassword ? "bi-eye" : "bi-eye-slash"
                          }`}
                        ></i>
                      </button>
                    </div>
                    ${passwordError &&
                    html`
                      <div className="text-danger small mt-1">
                        ${passwordError}
                      </div>
                    `}
                  </div>
                </div>

                <div
                  className="modal-footer border-0 bg-white d-flex justify-content-end gap-2"
                >
                  <button
                    type="button"
                    className="btn fw-semibold"
                    style=${{
                      backgroundColor: "#e2e8f0",
                      color: "#475569",
                      padding: "4px 14px",
                      fontSize: "13px",
                      borderRadius: "8px",
                    }}
                    onClick=${handleCloseConfirmModal}
                  >
                    বন্ধ করুন
                  </button>
                  <button
                    type="submit"
                    className="btn fw-semibold text-white"
                    style=${{
                      backgroundColor: "#05b36b",
                      borderColor: "#05b36b",
                      borderRadius: "8px",
                      padding: "4px 14px",
                      fontSize: "13px",
                    }}
                  >
                    প্রেরণ করুন
                  </button>
                </div>
              </form>
            </div>
          </div>
        `}
      </div>
    `;
  }

  window.GEMS.components.Step5Remarks = Step5Remarks;
})();
