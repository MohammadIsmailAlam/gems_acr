(function () {
  const { html } = window.GEMS;

  function Step1Medical({ acr, onNext }) {
    return html`
      <div>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label small text-muted">নাম :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${acr.name}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted"
              >বর্তমান পদবি :</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.designation}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted">কর্মস্থল :</label>
            <input
              className="form-control bg-light"
              readonly
              value=${acr.ministry}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted"
              >উচ্চতা (মিটার) :</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.medical.height}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted"
              >ওজন (কেজি) : *</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.medical.weight}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted"
              >দৃষ্টিশক্তি : *</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.medical.vision}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted"
              >রক্তের গ্রুপ :</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.medical.bloodGroup}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted">রক্তচাপ : *</label>
            <input className="form-control bg-light" readonly value="৮০/১২০" />
          </div>
          <div className="col-12">
            <label className="form-label small text-muted"
              >স্বাস্থ্যগত দুর্বলতা/অসামর্থ্যের প্রকৃতি (যদি থাকে) :</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.medical.disability}
            />
          </div>
          <div className="col-12">
            <label className="form-label small text-muted"
              >চিকিৎসাগত শ্রেণিবিভাগ : *</label
            >
            <input
              className="form-control bg-light"
              readonly
              value=${acr.medical.healthClass}
            />
          </div>
          <div className="col-12">
            <label className="form-label small text-muted d-block"
              >চিকিৎসা সনদ :</label
            >
            <span
              className="badge bg-info bg-opacity-10 text-primary border border-info px-3 py-2"
            >
              <i className="bi bi-file-earmark-pdf text-danger me-1"></i>
              medical_certificate_${acr.rawId}.pdf
            </span>
          </div>
        </div>
        <div className="text-end mt-4">
          <button className="btn btn-primary px-4" onClick=${onNext}>
            পরবর্তী
          </button>
        </div>
      </div>
    `;
  }

  window.GEMS.components.Step1Medical = Step1Medical;
})();
