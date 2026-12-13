(function () {
  const { html, data } = window.GEMS;

  function Step4Evaluation({
    scores = {},
    totalScore = 0,
    onScoreSelect,
    onBulkSelect,
    onSaveDraft,
    onPrev,
    onNext,
  }) {
    const personalItems = data.CRITERIA_PERSONAL || [];
    const performanceItems = data.CRITERIA_PERFORMANCE || [];
    const perfStartIndex = 1 + personalItems.length;

    const applyScore = (qNum, val) => {
      if (typeof onScoreSelect === "function") {
        onScoreSelect(qNum, val);
      }
    };

    // Applies the selected mark to BOTH ব্যক্তিগত বৈশিষ্ট্য and কার্যসম্পাদন items
    const handleAllSectionsBulkSelect = (val) => {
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

    const getAllSectionsBulkValue = () => {
      const allIndices = [
        ...personalItems.map((_, idx) => 1 + idx),
        ...performanceItems.map((_, idx) => perfStartIndex + idx),
      ];
      if (!allIndices.length) return null;

      const firstVal = scores[allIndices[0]];
      if (!firstVal) return null;

      const allMatch = allIndices.every((qNum) => scores[qNum] === firstVal);
      return allMatch ? firstVal : null;
    };

    const allSectionsBulkVal = getAllSectionsBulkValue();

    const renderCircles = ({
      selectedVal,
      onSelect,
      isBulk = false,
      ariaLabelPrefix = "",
    }) => html`
      <div className="d-flex justify-content-center gap-2">
        ${[4, 3, 2, 1].map((val) => {
          const isSelected = selectedVal === val;

          const baseStyle = {
            width: "34px",
            height: "34px",
            minWidth: "34px",
            borderRadius: "50%",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            lineHeight: "1",
            padding: "0",
            boxSizing: "border-box",
            userSelect: "none",
            transition: "all 0.15s ease",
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
              tabIndex="0"
              aria-pressed=${isSelected}
              title=${`${ariaLabelPrefix ? ariaLabelPrefix + " - " : ""}${data.toBnDigits(val)}`}
              style=${finalStyle}
              onClick=${() => onSelect(val)}
              onKeyDown=${(e) => {
                if (e.key === "Enter" || e.key === " ") {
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
              <!-- ব্যক্তিগত বৈশিষ্ট্য Section Header (applies to both sections) -->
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

              <!-- কার্যসম্পাদন Section Header (no number buttons) -->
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
                    ${data.numberToBengaliWords(totalScore)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Footer Actions -->
        <div className="d-flex justify-content-between mt-4 no-print">
          <button
            type="button"
            className="btn btn-light border px-4"
            onClick=${onPrev}
          >
            পূর্ববর্তী
          </button>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-warning text-white px-4"
              onClick=${onSaveDraft}
            >
              সংরক্ষণ করুন
            </button>
            <button
              type="button"
              className="btn btn-primary px-4"
              onClick=${onNext}
            >
              সংরক্ষণ ও পরবর্তী
            </button>
          </div>
        </div>
      </div>
    `;
  }

  window.GEMS.components.Step4Evaluation = Step4Evaluation;
})();
