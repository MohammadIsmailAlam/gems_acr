(function () {
  const { html, data } = window.GEMS;

  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

  const toBnNumberString = (raw) => {
    const str = String(raw ?? "").trim();
    if (!str) return "";
    const normalized = str.replace(/[০-৯]/g, (d) =>
      String(BN_DIGITS.indexOf(d)),
    );
    const num = Number(normalized);
    if (!Number.isNaN(num)) {
      return data && typeof data.toBnDigits === "function"
        ? data.toBnDigits(Math.max(0, Math.min(100, Math.floor(num))))
        : String(Math.max(0, Math.min(100, Math.floor(num)))).replace(
            /\d/g,
            (d) => BN_DIGITS[d],
          );
    }
    return str.replace(/\d/g, (d) => BN_DIGITS[d]);
  };

  const parseNumericMark = (raw) => {
    const str = String(raw ?? "").trim();
    if (!str) return null;
    const normalized = str.replace(/[০-৯]/g, (d) =>
      String(BN_DIGITS.indexOf(d)),
    );
    const match = normalized.match(/\d+(\.\d+)?/);
    if (!match) return null;
    const val = Number(match[0]);
    return Number.isNaN(val) ? null : val;
  };

  const toBengaliWordsClean = (numValue) => {
    if (numValue === null || numValue === undefined || Number.isNaN(numValue)) {
      return "";
    }
    const intVal = Math.max(0, Math.min(100, Math.floor(numValue)));
    if (data && typeof data.numberToBengaliWords === "function") {
      return String(data.numberToBengaliWords(intVal) || "")
        .replace(/[0-9০-৯()\-–—:]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
    return "";
  };

  function Step6Countersign({
    acr,
    totalScore = 0,
    countersignData = {},
    isReadOnly = false,
    onChange,
    onSaveDraft,
    onSubmit,
  }) {
    const [errors, setErrors] = React.useState({
      agreement: "",
      agreeComment: "",
      adverseRemark: "",
      attachment: "",
    });

    const [showConfirmModal, setShowConfirmModal] = React.useState(false);
    const [password, setPassword] = React.useState("");
    const [showPassword, setShowPassword] = React.useState(false);
    const [passwordError, setPasswordError] = React.useState("");

    const defaultScoreBn =
      data && typeof data.toBnDigits === "function"
        ? data.toBnDigits(totalScore)
        : toBnNumberString(totalScore);
    const defaultScoreWords = toBengaliWordsClean(Number(totalScore) || 0);

    const agreement = countersignData.agreement || ""; // "" | "yes" | "no"
    const agreeComment = countersignData.agreeComment || "";
    const sameOfficerReason = countersignData.sameOfficerReason || "";
    const adverseRemark = countersignData.adverseRemark || "";

    const givenMarksBn =
      agreement === "no"
        ? countersignData.givenMarksBn !== undefined
          ? countersignData.givenMarksBn
          : defaultScoreBn
        : defaultScoreBn;

    const givenMarksWords =
      agreement === "no"
        ? countersignData.givenMarksWords !== undefined
          ? countersignData.givenMarksWords
          : defaultScoreWords
        : defaultScoreWords;

    const attachmentFile = countersignData.attachmentFile || null;

    const numericMark =
      agreement === "no"
        ? parseNumericMark(givenMarksBn)
        : Number(totalScore) || 0;

    const isNegativeRemarkMandatory =
      agreement === "no" && numericMark !== null && numericMark < 70;

    const isAttachmentMandatory =
      String(adverseRemark || "").trim().length > 0 ||
      (isNegativeRemarkMandatory &&
        String(adverseRemark || "").trim().length > 0);

    // Disabled/read-only unless an option is selected as "no" ("না")
    const isMarksReadOnly = isReadOnly || agreement !== "no";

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

    const updateField = (patch) => {
      if (isReadOnly) return;
      if (typeof onChange === "function") {
        onChange({
          agreement,
          agreeComment,
          sameOfficerReason,
          adverseRemark,
          givenMarksBn,
          givenMarksWords,
          attachmentFile,
          ...patch,
        });
      }
    };

    const handleMarksBnChange = (e) => {
      if (isMarksReadOnly) return;
      const bnVal = toBnNumberString(e.target.value);
      const parsed = parseNumericMark(bnVal);
      const wordsVal = parsed !== null ? toBengaliWordsClean(parsed) : "";

      if (parsed === null || parsed >= 70) {
        setErrors((p) => ({ ...p, adverseRemark: "", attachment: "" }));
      }

      updateField({
        givenMarksBn: bnVal,
        givenMarksWords: wordsVal,
      });
    };

    const validate = () => {
      const nextErrors = {
        agreement: "",
        agreeComment: "",
        adverseRemark: "",
        attachment: "",
      };

      if (!agreement) {
        nextErrors.agreement =
          "অনুবেদনকারীর মূল্যায়নের সঙ্গে একমত কি না নির্বাচন করুন";
      }

      if (agreement === "yes" && !String(agreeComment || "").trim()) {
        nextErrors.agreeComment = "একমত হলে মন্তব্য লেখা আবশ্যক";
      }

      if (isNegativeRemarkMandatory && !String(adverseRemark || "").trim()) {
        nextErrors.adverseRemark =
          "নম্বর ৭০-এর কম হলে বিরূপ মন্তব্য লেখা আবশ্যক";
      }

      if (String(adverseRemark || "").trim().length > 0 && !attachmentFile) {
        nextErrors.attachment =
          "বিরূপ মন্তব্যের ক্ষেত্রে অনুশাসনমালার ৪.৩ নং অনুচ্ছেদ অনুসরণপূর্বক দালিলিক তথ্যপ্রমাণ সংযুক্ত করা আবশ্যক";
      }

      setErrors(nextErrors);
      return (
        !nextErrors.agreement &&
        !nextErrors.agreeComment &&
        !nextErrors.adverseRemark &&
        !nextErrors.attachment
      );
    };

    const handleDraft = () => {
      if (isReadOnly) return;
      if (!validate()) return;
      if (typeof onSaveDraft === "function") {
        onSaveDraft({
          agreement,
          agreeComment: agreement === "yes" ? agreeComment : "",
          sameOfficerReason,
          adverseRemark,
          givenMarksBn,
          givenMarksWords,
          attachmentFile,
        });
      }
    };

    const handleOpenModal = () => {
      if (isReadOnly) return;
      if (!validate()) return;
      setPassword("");
      setShowPassword(false);
      setPasswordError("");
      setShowConfirmModal(true);
    };

    const handleCloseModal = () => {
      setShowConfirmModal(false);
      setPassword("");
      setShowPassword(false);
      setPasswordError("");
    };

    const handleConfirmSubmit = (e) => {
      if (e && typeof e.preventDefault === "function") {
        e.preventDefault();
      }
      if (isReadOnly) return;

      if (!String(password || "").trim()) {
        setPasswordError("অনুগ্রহ করে আপনার পাসওয়ার্ড লিখুন");
        return;
      }

      setPasswordError("");
      setShowConfirmModal(false);

      if (typeof onSubmit === "function") {
        onSubmit({
          agreement,
          agreeComment: agreement === "yes" ? agreeComment : "",
          sameOfficerReason,
          adverseRemark,
          givenMarksBn,
          givenMarksWords,
          attachmentFile,
          password,
        });
      }
    };

    return html`
      <div>
        <!-- অনুবেদনকারীর মূল্যায়নের সঙ্গে একমত কি না -->
        <div className="mb-4">
          <label className="form-label">
            অনুবেদনকারীর মূল্যায়নের সঙ্গে একমত কি না?
            <span className="text-danger ms-1">*</span>
          </label>
          <div className="d-flex align-items-center gap-4 mt-1">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="countersignAgreement"
                id="agreeYes"
                value="yes"
                checked=${agreement === "yes"}
                disabled=${isReadOnly}
                onChange=${() => {
                  setErrors((p) => ({
                    ...p,
                    agreement: "",
                    adverseRemark: "",
                  }));
                  updateField({
                    agreement: "yes",
                    givenMarksBn: defaultScoreBn,
                    givenMarksWords: defaultScoreWords,
                  });
                }}
              />
              <label className="form-check-label" htmlFor="agreeYes">
                হ্যাঁ
              </label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="countersignAgreement"
                id="agreeNo"
                value="no"
                checked=${agreement === "no"}
                disabled=${isReadOnly}
                onChange=${() => {
                  setErrors((p) => ({
                    ...p,
                    agreement: "",
                    agreeComment: "",
                  }));
                  updateField({
                    agreement: "no",
                    agreeComment: "",
                    givenMarksBn:
                      countersignData.givenMarksBn !== undefined
                        ? countersignData.givenMarksBn
                        : defaultScoreBn,
                    givenMarksWords:
                      countersignData.givenMarksWords !== undefined
                        ? countersignData.givenMarksWords
                        : defaultScoreWords,
                  });
                }}
              />
              <label className="form-check-label" htmlFor="agreeNo"> না </label>
            </div>
          </div>
          ${errors.agreement &&
          html`
            <div className="text-danger small mt-1">${errors.agreement}</div>
          `}
        </div>

        <!-- একমত হলে মন্তব্য (শুধুমাত্র 'হ্যাঁ' নির্বাচিত হলে প্রদর্শিত হবে) -->
        ${agreement === "yes" &&
        html`
          <div className="mb-4">
            <label className="form-label">
              একমত হলে মন্তব্য (যদি থাকে) :
              <span className="text-danger ms-1">*</span>
            </label>
            <textarea
              className=${`form-control ${errors.agreeComment ? "is-invalid" : ""}`}
              rows="4"
              placeholder=${isReadOnly ? "" : "মন্তব্য লিখুন"}
              value=${agreeComment}
              readonly=${isReadOnly}
              onChange=${(e) => {
                if (errors.agreeComment) {
                  setErrors((p) => ({ ...p, agreeComment: "" }));
                }
                updateField({ agreeComment: e.target.value });
              }}
            ></textarea>
            ${errors.agreeComment &&
            html`
              <div className="invalid-feedback d-block small">
                ${errors.agreeComment}
              </div>
            `}
          </div>
        `}

        <!-- অনুবেদনকারী ও প্রতিস্বাক্ষরকারী একই ব্যক্তি হলে বা প্রতিস্বাক্ষর প্রয়োজন না হলে কারণ -->
        <div className="mb-4">
          <label className="form-label">
            অনুবেদনকারী ও প্রতিস্বাক্ষরকারী একই ব্যক্তি হলে বা প্রতিস্বাক্ষর
            প্রয়োজন না হলে কারণ :
          </label>
          <textarea
            className="form-control"
            rows="4"
            placeholder=${isReadOnly ? "" : "কারণ লিখুন"}
            value=${sameOfficerReason}
            readonly=${isReadOnly}
            onChange=${(e) =>
              updateField({ sameOfficerReason: e.target.value })}
          ></textarea>
        </div>

        <!-- বিরূপ মন্তব্য -->
        <div className="mb-4">
          <label className="form-label">
            বিরূপ মন্তব্য (যদি থাকে) :
            ${isNegativeRemarkMandatory &&
            html`<span className="text-danger ms-1">*</span>`}
          </label>
          <textarea
            className=${`form-control ${errors.adverseRemark ? "is-invalid" : ""}`}
            rows="4"
            placeholder=${isReadOnly ? "" : "বিরূপ মন্তব্য লিখুন"}
            value=${adverseRemark}
            readonly=${isReadOnly}
            onChange=${(e) => {
              const nextVal = e.target.value;
              if (errors.adverseRemark && String(nextVal).trim()) {
                setErrors((p) => ({ ...p, adverseRemark: "" }));
              }
              if (errors.attachment && !String(nextVal).trim()) {
                setErrors((p) => ({ ...p, attachment: "" }));
              }
              updateField({ adverseRemark: nextVal });
            }}
          ></textarea>
          ${errors.adverseRemark &&
          html`
            <div className="invalid-feedback d-block small">
              ${errors.adverseRemark}
            </div>
          `}
        </div>

        <!-- প্রদত্ত নম্বর -->
        <div className="mb-3">
          <label className="form-label">প্রদত্ত নম্বর :</label>
          <div className="row g-3" style=${{ maxWidth: 460 }}>
            <div className="col-sm-6">
              <label className="form-label small text-muted">অঙ্কে</label>
              <input
                type="text"
                inputmode="numeric"
                className=${`form-control ${isMarksReadOnly ? "bg-light" : ""}`}
                value=${givenMarksBn}
                readonly=${isMarksReadOnly}
                onChange=${handleMarksBnChange}
              />
            </div>
            <div className="col-sm-6">
              <label className="form-label small text-muted">কথায়</label>
              <input
                type="text"
                className="form-control bg-light"
                placeholder=${isReadOnly ? "" : "কথায়"}
                value=${givenMarksWords}
                readonly
              />
            </div>
          </div>
        </div>

        <p className="text-muted small mb-4">
          *(বি. দ্র. : বিরূপ মন্তব্যের ক্ষেত্রে অনুশাসনমালার ৪.৩ নং অনুচ্ছেদ
          অনুসরণপূর্বক সতর্কীকরণ নোটিশসহ দালিলিক তথ্যপ্রমাণ সংযুক্ত করতে হবে)
        </p>

        <!-- সংযুক্তি -->
        <div className="mb-4" style=${{ maxWidth: 420 }}>
          <label className="form-label">
            সংযুক্তি
            ${isAttachmentMandatory &&
            html`<span className="text-danger ms-1">*</span>`}
          </label>
          ${!isReadOnly &&
          html`
            <div>
              <input
                type="file"
                className=${`form-control form-control-sm ${errors.attachment ? "is-invalid" : ""}`}
                onChange=${(e) => {
                  const file =
                    e.target.files && e.target.files[0]
                      ? e.target.files[0]
                      : null;
                  if (file && errors.attachment) {
                    setErrors((p) => ({ ...p, attachment: "" }));
                  }
                  updateField({ attachmentFile: file });
                }}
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

        <!-- তারিখ ও প্রতিস্বাক্ষরকারীর স্বাক্ষর ব্লক -->
        <div
          className="d-flex justify-content-between align-items-end mt-5 pt-3"
        >
          <div className="small">
            তারিখ :
            <strong
              >${isReadOnly && acr && acr.countersignDate
                ? acr.countersignDate
                : ""}</strong
            >
          </div>
          <div className="text-center small">
            <div>মোহাম্মদ ইসমাইল আলম</div>
            <div>সহকারী প্রোগ্রামার</div>
            <div>জনপ্রশাসন মন্ত্রণালয়</div>
            <div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</div>
          </div>
        </div>

        <!-- অ্যাকশন বাটন -->
        <div className="d-flex justify-content-end mt-4 no-print">
          ${!isReadOnly &&
          html`
            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-warning text-white"
                style=${{ padding: "4px 14px", fontSize: "13px" }}
                onClick=${handleDraft}
              >
                সংরক্ষণ করুন
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick=${handleOpenModal}
                style=${{ padding: "4px 14px", fontSize: "13px" }}
              >
                প্রেরণ করুন
              </button>
            </div>
          `}
        </div>

        <!-- পাসওয়ার্ড নিশ্চিতকরণ মডাল -->
        ${showConfirmModal &&
        html`
          <div
            className="modal fade show d-block"
            tabindex="-1"
            role="dialog"
            aria-modal="true"
            style=${{ backgroundColor: "rgba(15, 23, 42, 0.45)" }}
            onClick=${handleCloseModal}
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
                    onClick=${handleCloseModal}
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
                  className="modal-footer border-0 px-4 py-3 bg-white d-flex justify-content-end gap-2"
                >
                  <button
                    type="button"
                    className="btn"
                    style=${{
                      backgroundColor: "#e2e8f0",
                      color: "#475569",
                      borderRadius: "8px",
                      padding: "4px 14px",
                      fontSize: "13px",
                    }}
                    onClick=${handleCloseModal}
                  >
                    বন্ধ করুন
                  </button>
                  <button
                    type="submit"
                    className="btn text-white"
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

  window.GEMS.components.Step6Countersign = Step6Countersign;
})();
