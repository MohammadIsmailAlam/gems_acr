(function () {
  const { html, data } = window.GEMS;

  const toBengaliWordsOnly = (num) => {
    const raw =
      typeof data.numberToBengaliWords === "function"
        ? String(data.numberToBengaliWords(num) || "")
        : "";

    return raw
      .replace(/[0-9০-৯()\-–—:]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  function Step4Evaluation({
    scores = {},
    totalScore = 0,
    isReadOnly = false,
    onScoreSelect,
    onBulkSelect,
    onSaveDraft,
    onPrev,
    onNext,
    notify,
  }) {
    const personalItems = data.CRITERIA_PERSONAL || [];
    const performanceItems = data.CRITERIA_PERFORMANCE || [];
    const perfStartIndex = 1 + personalItems.length;

    const officer = window.GEMS.data.RIO_SIGNATORY;

    // Apply individual score
    const applyScore = (qNum, val) => {
      if (isReadOnly) return;

      if (typeof onScoreSelect === "function") {
        onScoreSelect(qNum, val);
      }
    };

    // Apply bulk score
    const handleAllSectionsBulkSelect = (val) => {
      if (isReadOnly) return;

      if (typeof onBulkSelect === "function") {
        onBulkSelect(val);
        return;
      }

      personalItems.forEach((_, idx) => {
        applyScore(1 + idx, val);
      });

      performanceItems.forEach((_, idx) => {
        applyScore(perfStartIndex + idx, val);
      });
    };

    // Get bulk selected value
    const getAllSectionsBulkValue = () => {
      const allIndices = [
        ...personalItems.map((_, idx) => 1 + idx),
        ...performanceItems.map((_, idx) => perfStartIndex + idx),
      ];

      if (!allIndices.length) return null;

      const firstVal = scores[allIndices[0]];

      if (!firstVal) return null;

      const allMatch = allIndices.every(
        (qNum) => Number(scores[qNum]) === Number(firstVal),
      );

      return allMatch ? firstVal : null;
    };

    const allSectionsBulkVal = getAllSectionsBulkValue();

    // Render score circles
    const renderCircles = ({
      selectedVal,
      onSelect,
      isBulk = false,
      ariaLabelPrefix = "",
    }) => html`
      <div className="d-flex justify-content-center gap-2">
        ${[4, 3, 2, 1].map((val) => {
          const isSelected =
            selectedVal !== undefined &&
            selectedVal !== null &&
            Number(selectedVal) === val;

          const baseStyle = {
            width: "34px",
            height: "34px",
            minWidth: "34px",
            borderRadius: "50%",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: isReadOnly ? "default" : "pointer",
            fontWeight: "600",
            fontSize: "14px",
            lineHeight: "1",
            padding: "0",
            boxSizing: "border-box",
            userSelect: "none",
            transition: "all 0.15s ease",
            opacity: isReadOnly && !isSelected ? 0.65 : 1,
          };

          const unselectedStyle = {
            ...baseStyle,
            border: "1.5px solid #93c5fd",
            backgroundColor: "#ffffff",
            color: "#1e293b",
          };

          const selectedBlueStyle = {
            ...baseStyle,
            border: "1.5px solid #0095e8",
            backgroundColor: "#0095e8",
            color: "#ffffff",
          };

          const selectedGreenStyle = {
            ...baseStyle,
            border: "1.5px solid #16a34a",
            backgroundColor: "#16a34a",
            color: "#ffffff",
          };

          let finalStyle = unselectedStyle;

          if (isSelected) {
            finalStyle = isBulk ? selectedGreenStyle : selectedBlueStyle;
          }

          return html`
            <span
              key=${val}
              role="button"
              tabIndex=${isReadOnly ? "-1" : "0"}
              aria-pressed=${isSelected}
              aria-disabled=${isReadOnly}
              title=${`${ariaLabelPrefix ? ariaLabelPrefix + " - " : ""}${data.toBnDigits(val)}`}
              style=${finalStyle}
              onClick=${() => {
                if (!isReadOnly) onSelect(val);
              }}
              onKeyDown=${(e) => {
                if (!isReadOnly && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelect(val);
                }
              }}
            >
              ${data.toBnDigits(val)}
            </span>
          `;
        })}
      </div>
    `;

    // Render criteria rows
    const renderCriteriaRows = (items, startIndex) =>
      items.map((label, idx) => {
        const qNum = startIndex + idx;

        return html`
          <tr key=${qNum}>
            <td className="text-center text-muted">${data.toBnDigits(qNum)}</td>

            <td>${label}</td>

            <td className="text-center">
              ${renderCircles({
                selectedVal: scores[qNum],
                onSelect: (val) => applyScore(qNum, val),
                isBulk: false,
                ariaLabelPrefix: label,
              })}
            </td>
          </tr>
        `;
      });

    // Required score validation
    const allCriteriaIndices = [
      ...personalItems.map((_, idx) => 1 + idx),
      ...performanceItems.map((_, idx) => perfStartIndex + idx),
    ];

    const isAllScoresProvided = () =>
      allCriteriaIndices.length > 0 &&
      allCriteriaIndices.every((qNum) => {
        const score = Number(scores[qNum]);

        return [1, 2, 3, 4].includes(score);
      });

    // Save draft validation
    const handleSaveDraft = () => {
      if (!isAllScoresProvided()) {
        if (typeof notify === "function") {
          notify("সকল মূল্যায়নের নম্বর প্রদান করুন", "warning");
        }
        return;
      }

      if (typeof onSaveDraft === "function") {
        onSaveDraft();
      }
    };

    // Next validation
    const handleNext = () => {
      if (!isAllScoresProvided()) {
        if (typeof notify === "function") {
          notify("সকল মূল্যায়নের নম্বর প্রদান করুন", "warning");
        }
        return;
      }

      if (typeof onNext === "function") {
        onNext();
      }
    };

    return html`
      <div className="step4-eval">
        <div className="table-responsive">
          <table className="table table-bordered align-middle mb-0 step4-table">
            <thead>
              <tr>
                <th className="text-center" style=${{ width: 90 }}>ক্রমিক</th>

                <th className="text-center">মূল্যায়নের বিষয়</th>

                <th className="text-center" style=${{ width: 600 }}>
                  প্রাপ্ত নম্বর
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="step4-section-row">
                <td colspan="2" className="text-center fw-bold">
                  ব্যক্তিগত বৈশিষ্ট্য
                </td>

                <td className="text-center">
                  ${renderCircles({
                    selectedVal: allSectionsBulkVal,
                    onSelect: handleAllSectionsBulkSelect,
                    isBulk: true,
                    ariaLabelPrefix: "ব্যক্তিগত বৈশিষ্ট্য ও কার্যসম্পাদন (সব)",
                  })}
                </td>
              </tr>

              ${renderCriteriaRows(personalItems, 1)}

              <tr className="step4-section-row">
                <td colspan="3" className="text-center fw-bold">
                  কার্যসম্পাদন
                </td>
              </tr>

              ${renderCriteriaRows(performanceItems, perfStartIndex)}
            </tbody>
          </table>
        </div>

        <!-- Score Summary Table -->
        <div className="mt-4">
          <div className="fw-bold small mb-2">মোট প্রাপ্ত নম্বর</div>

          <div className="table-responsive">
            <table className="table table-bordered text-center small mb-0">
              <thead className="table-light">
                <tr>
                  <th>মোট প্রাপ্ত নম্বর (অনুবেদনকারীর মূল্যায়নের যোগফল)</th>
                  <th>অসাধারণ<br />৯৫-১০০</th>
                  <th>অত্যুত্তম<br />৮৫-৯৪</th>
                  <th>উত্তম<br />৬১-৮৪</th>
                  <th>চলতিমান<br />৪১-৬০</th>
                  <th>চলতি মানের নিচে<br />৪০ বা তার নিচে</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="fw-bold">অঙ্কে</td>

                  <td className="fw-bold text-primary">
                    ${totalScore >= 95 ? data.toBnDigits(totalScore) : ""}
                  </td>

                  <td className="fw-bold text-primary">
                    ${totalScore >= 85 && totalScore <= 94
                      ? data.toBnDigits(totalScore)
                      : ""}
                  </td>

                  <td className="fw-bold text-primary">
                    ${totalScore >= 61 && totalScore <= 84
                      ? data.toBnDigits(totalScore)
                      : ""}
                  </td>

                  <td className="fw-bold text-primary">
                    ${totalScore >= 41 && totalScore <= 60
                      ? data.toBnDigits(totalScore)
                      : ""}
                  </td>

                  <td className="fw-bold text-primary">
                    ${totalScore > 0 && totalScore <= 40
                      ? data.toBnDigits(totalScore)
                      : ""}
                  </td>
                </tr>

                <tr>
                  <td className="fw-bold">কথায়</td>

                  <td colspan="5" className="fw-semibold text-start ps-3">
                    ${toBengaliWordsOnly(totalScore)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Signature Block -->
        <div className="d-flex justify-content-end mt-4 pt-2">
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

              <div className="text-muted" style=${{ fontSize: "11px" }}>
                ১৩/১২/২০২৬
              </div>
            `}

            <div className="fw-bold">${officer.name}</div>
            <div>${officer.designation}</div>
            <div>${officer.ministry}</div>
            <div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div className="d-flex justify-content-end mt-4 no-print">
          <div className="d-flex gap-2">
            ${!isReadOnly &&
            html`
              <button
                type="button"
                className="btn btn-warning text-white"
                style=${{ padding: "4px 14px", fontSize: "13px" }}
                onClick=${handleSaveDraft}
              >
                সংরক্ষণ করুন
              </button>
            `}

            <button
              type="button"
              className="btn btn-primary"
              style=${{ padding: "4px 14px", fontSize: "13px" }}
              onClick=${handleNext}
            >
              ${isReadOnly ? "পরবর্তী" : "সংরক্ষণ ও পরবর্তী"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  window.GEMS.components.Step4Evaluation = Step4Evaluation;
})();
