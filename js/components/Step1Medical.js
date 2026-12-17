(function () {
  const { html } = window.GEMS;

  function Step1Medical({ acr, onNext }) {
    const safeAcr = acr || {};
    const medical = safeAcr.medical || {};

    return html`
      <div>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">নাম :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${safeAcr.name || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">বর্তমান পদবি :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${safeAcr.designation || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">কর্মস্থল :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${safeAcr.ministry || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">উচ্চতা (মিটার) :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${medical.height || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">ওজন (কেজি) : *</label>
            <input
              className="form-control bg-light"
              readonly
              value=${medical.weight || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">দৃষ্টিশক্তি : *</label>
            <input
              className="form-control bg-light"
              readonly
              value=${medical.vision || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">রক্তের গ্রুপ :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${medical.bloodGroup || ""}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">রক্তচাপ : *</label>
            <input
              className="form-control bg-light"
              readonly
              value=${medical.bloodPressure || "৮০/১২০"}
            />
          </div>
          <div className="col-12">
            <label className="form-label"
              >স্বাস্থ্যগত দুর্বলতা/অসামর্থ্যের প্রকৃতি (যদি থাকে) :</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${medical.disability || ""}
            />
          </div>
          <div className="col-12">
            <label className="form-label">চিকিৎসাগত শ্রেণিবিভাগ : *</label>
            <input
              className="form-control bg-light"
              readonly
              value=${medical.healthClass || ""}
            />
          </div>
          <div className="col-12">
            <label className="form-label d-block">চিকিৎসা সনদ :</label>

            <a
              href="./assets/medicalRe.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="badge bg-info bg-opacity-10 text-primary border border-info px-3 py-2 text-decoration-none"
              style=${{ cursor: "pointer", fontSize: "13px" }}
            >
              <i className="bi bi-file-earmark-pdf text-danger me-1"></i>
              medicaRe.pdf
            </a>
          </div>
        </div>
        <div className="text-end mt-4">
          <button
            type="button"
            className="btn btn-primary"
            style=${{ padding: "4px 14px", fontSize: "13px" }}
            onClick=${onNext}
          >
            পরবর্তী
          </button>
        </div>
      </div>
    `;
  }

  window.GEMS.components.Step1Medical = Step1Medical;
})();
