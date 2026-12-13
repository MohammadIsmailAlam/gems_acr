(function () {
  const { html } = window.GEMS;

  function Step5Remarks({
    acr,
    remarks,
    remarkType,
    onRemarksChange,
    onRemarkTypeChange,
    onSaveDraft,
    onPrev,
    onSubmit,
  }) {
    return html`
      <div>
        <div className="mb-3">
          <label className="form-label small fw-bold">
            ৪র্থ অংশে বর্ণিত হয়নি এমন বিষয়ে মন্তব্য (যদি থাকে) :
          </label>
          <textarea
            className="form-control"
            rows="4"
            placeholder="মন্তব্য লিখুন"
            value=${remarks}
            onChange=${(e) => onRemarksChange(e.target.value)}
          ></textarea>
        </div>

        <div className="form-check mb-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="commendatory"
            checked=${remarkType.commendatory}
            onChange=${(e) =>
              onRemarkTypeChange({
                ...remarkType,
                commendatory: e.target.checked,
              })}
          />
          <label className="form-check-label small" htmlFor="commendatory"
            >প্রশংসামূলক মন্তব্য</label
          >
        </div>

        <div className="form-check mb-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="adverse"
            checked=${remarkType.adverse}
            onChange=${(e) =>
              onRemarkTypeChange({ ...remarkType, adverse: e.target.checked })}
          />
          <label className="form-check-label small" htmlFor="adverse"
            >বিরূপ মন্তব্য</label
          >
        </div>

        <p className="text-muted small">
          *(বি. দ্র. : বিরূপ মন্তব্যের ক্ষেত্রে অনুশাসনমালার ৪.৩ নং অনুচ্ছেদ
          অনুসরণপূর্বক সতর্কীকরণ নোটিশসহ দালিলিক তথ্যপ্রমাণ সংযুক্ত করতে হবে)
        </p>

        <div className="mb-4" style=${{ maxWidth: 400 }}>
          <label className="form-label small fw-bold">সংযুক্তি</label>
          <input type="file" className="form-control form-control-sm" />
          <div className="form-text small">ফাইলের সর্বোচ্চ সাইজ ৪ এমবি</div>
        </div>

        <div
          className="d-flex justify-content-between align-items-end mt-5 pt-3 border-top"
        >
          <div className="small">তারিখ : <strong>১৩/১২/২০২৬</strong></div>
          <div className="text-center small">
            <div className="fw-bold">${acr.name}</div>
            <div>${acr.designation}</div>
            <div>${acr.ministry}</div>
            <div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</div>
          </div>
        </div>

        <div className="d-flex justify-content-between mt-4 no-print">
          <button className="btn btn-light border px-4" onClick=${onPrev}>
            পূর্ববর্তী
          </button>
          <div className="d-flex gap-2">
            <button
              className="btn btn-warning text-white px-4"
              onClick=${onSaveDraft}
            >
              সংরক্ষণ করুন
            </button>
            <button className="btn btn-primary px-4" onClick=${onSubmit}>
              প্রেরণ করুন
            </button>
          </div>
        </div>
      </div>
    `;
  }

  window.GEMS.components.Step5Remarks = Step5Remarks;
})();
