(function () {
  const { html } = window.GEMS;

  function Step3Personal({ acr, onPrev, onNext, isReadOnly = true }) {
    const prefixes = ["ক)", "খ)", "গ)", "ঘ)", "ঙ)"];

    const infoRows = [
      { label: "১। নাম", value: acr.name },
      { label: "২। পিতার নাম", value: acr.personal.father },
      { label: "৩। মাতার নাম", value: acr.personal.mother },
      { label: "৪। জন্মতারিখ", value: acr.personal.dob },
      { label: "৫। পিআরএল শুরুর তারিখ", value: acr.personal.prlDate },
      { label: "৬। (ক) বৈবাহিক অবস্থা", value: acr.personal.marital },
      {
        label: "(খ) বর্তমান সন্তান সংখ্যা",
        value: acr.personal.children || "০",
      },
      { label: "৭। সর্বোচ্চ শিক্ষাগত যোগ্যতা", value: acr.personal.education },
      { label: "৮। ই-মেইল (ব্যক্তিগত)", value: acr.email },
      { label: "৯। চাকরিতে প্রবেশের তারিখ", value: "-" },
      { label: "(ক) সরকারি চাকরিতে", value: acr.personal.govtJoin },
      {
        label: "(খ) গেজেটেড পদে",
        value: acr.personal.gazettedJoin || acr.personal.govtJoin,
      },
      {
        label: "(গ) ক্যাডারে",
        value: acr.personal.cadreJoin || acr.personal.govtJoin,
      },
      { label: "১০। অনুবেদনে বিবেচ্য সময়ে কর্মরত", value: "-" },
      { label: "(ক) পদের নাম", value: acr.designation },
      { label: "(খ) কর্মস্থল", value: acr.ministry },
      { label: "(গ) যোগদানের তারিখ", value: "চলমান" },
      {
        label: "১১। অনুবেদনকারীর অধীনে চাকরির পূর্ণ মেয়াদ",
        value: "০১/১২/২০২৬ - ০১/১২/২০২৬",
      },
    ];

    return html`
      <div className="step3-personal">
        <!-- বিবেচ্য সময়ে কর্মরত মন্ত্রণালয়/বিভাগ/অফিসের নাম -->
        <div className="row align-items-center g-2 mb-3">
          <div className="col-auto">
            <label className="form-label mb-0">
              অনুবেদনে বিবেচ্য সময়ে কর্মরত মন্ত্রণালয়/বিভাগ/অফিসের নাম *
            </label>
          </div>
          <div className="col-md-5">
            <input
              type="text"
              className="form-control form-control-sm bg-light"
              readonly
              value=${`${acr.designation}, ${acr.ministry}`}
            />
          </div>
        </div>

        <!-- বিবেচ্য সময়কাল -->
        <p className="mb-4">
          বিবেচ্য সময়কাল : ${acr.period} পর্যন্ত সময়ের গোপনীয় অনুবেদন।
        </p>

        <!-- ব্যক্তিগত তথ্য (Grid Layout: col-4 label, col-8 value) -->
        <div className="mb-4">
          ${infoRows.map(
            (row) => html`
              <div className="row py-1 row-label" key=${row.label}>
                <div className="col-4 text-dark">${row.label}</div>
                <div className="col-8">
                  :
                  ${row.bold ? html`<strong>${row.value}</strong>` : row.value}
                </div>
              </div>
            `,
          )}
        </div>

        <!-- ১২। দায়িত্ব ও কাজের বিবরণ (Clear gaps between each row) -->
        <div className="step3-duties mb-4">
          <label className="form-label mb-3 d-block">
            ১২। অনুবেদনে বিবেচ্য সময়ের কাজের সংক্ষিপ্ত বিবরণ (সর্বোচ্চ ৫টি) *
          </label>

          ${acr.personal.duties.map(
            (duty, i) => html`
              <div
                key=${i}
                className="step3-duty-row d-flex align-items-center gap-3 mb-3"
              >
                <span className="small fw-semibold step3-prefix">
                  ${prefixes[i]}
                </span>
                <input
                  type="text"
                  className="form-control bg-light py-2"
                  readonly=${isReadOnly}
                  disabled=${isReadOnly}
                  value=${duty}
                />
              </div>
            `,
          )}
        </div>

        <!-- তারিখ ও স্বাক্ষর -->
        <div
          className="d-flex justify-content-between align-items-end mt-5 pt-3"
        >
          <div className="small">তারিখ : <strong>১০/১২/২০২৬</strong></div>
          <div className="text-center small">
            <div className="mb-1">
              <img
                src="./assets/nuruvai.png"
                alt="Sign Img"
                style=${{
                  width: 150,
                  height: 80,
                  objectFit: "fill",
                }}
              />
            </div>
            <div className="text-muted" style=${{ fontSize: "11px" }}>
              ১০/১২/২০২৬
            </div>
            <div className="fw-bold">${acr.name}</div>
            <div>${acr.designation}</div>
            <div>${acr.ministry}</div>
            <div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</div>
          </div>
        </div>

        <!-- Navigation -->
        <div className="d-flex justify-content-end mt-4 pt-2 no-print">
          <button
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

  window.GEMS.components.Step3Personal = Step3Personal;
})();
