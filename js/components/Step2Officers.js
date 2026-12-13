(function () {
  const { html } = window.GEMS;

  function Step2Officers({ acr, onPrev, onNext, isReadOnly = true }) {
    const officer = acr || {
      name: "নুরুল হুদা",
      designation: "সিনিয়র কনসালটেন্ট",
      ministry: "জনপ্রশাসন মন্ত্রণালয়",
    };

    return html`
      <div>
        <!-- ১. অনুবেদনকারী (Reporting Officer) -->
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label small fw-bold">
              ১. অনুবেদনকারীর নাম *
            </label>

            <div
              className="p-2 border rounded bg-light d-flex align-items-center gap-2"
            >
              <div
                className="rounded bg-secondary text-white px-2 py-1 fw-bold"
              >
                মো
              </div>

              <div className="small">
                <div className="fw-bold text-primary">
                  মোহাম্মদ ইসমাইল আলম (২২২৫৫৫)
                </div>
                <div className="text-muted">সহকারী প্রোগ্রামার</div>
                <div className="text-muted">জনপ্রশাসন মন্ত্রণালয়</div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">ই-মেইল</label>
            <input
              type="text"
              className="form-control bg-light"
              readonly
              disabled="{isReadOnly}"
              value="mohammadismailalam89@gmail.com"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">
              অনুবেদনকারীর অধীনে প্রকৃত কর্মকাল (হতে) *
            </label>
            <input
              type="date"
              className="form-control"
              defaultValue="2026-12-01"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">পর্যন্ত *</label>
            <input
              type="date"
              className="form-control"
              defaultValue="2026-12-01"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">
              প্রযোজ্য ক্ষেত্রে প্রাক্তন পদবি
            </label>
            <select
              className="form-select bg-light"
              defaultValue="সিনিয়র কনসালটেন্ট"
              disabled="{isReadOnly}"
            >
              <option value="সিনিয়র কনসালটেন্ট">
                সহকারী প্রোগ্রামার — জনপ্রশাসন মন্ত্রণালয়
              </option>
              <option value="প্রোগ্রামার">
                প্রোগ্রামার — জনপ্রশাসন মন্ত্রণালয়
              </option>
            </select>
          </div>

          <div className="col-md-6"></div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">
              অনুবেদনকারীর অতীতে প্রকৃত কর্মকাল (হতে) *
            </label>
            <input
              type="date"
              className="form-control"
              defaultValue="2026-12-01"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">পর্যন্ত *</label>
            <input
              type="date"
              className="form-control"
              defaultValue="2026-12-01"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">
              প্রযোজ্য ক্ষেত্রে প্রাক্তন পদবি
            </label>
            <select
              className="form-select bg-light"
              defaultValue="সহকারী প্রোগ্রামার"
              disabled="{isReadOnly}"
            >
              <option value="সহকারী প্রোগ্রামার">
                সহকারী প্রোগ্রামার — জনপ্রশাসন মন্ত্রণালয়
              </option>
              <option value="উপসচিব">উপসচিব — জনপ্রশাসন মন্ত্রণালয়</option>
            </select>
          </div>
        </div>

        <hr className="my-4" />

        <!-- ২. প্রতিস্বাক্ষরকারী (Countersigning Officer) -->
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label small fw-bold">
              ২. প্রতিস্বাক্ষরকারীর নাম *
            </label>

            <div
              className="p-2 border rounded bg-light d-flex align-items-center gap-2"
            >
              <div
                className="rounded bg-secondary text-white px-2 py-1 fw-bold"
              >
                মো
              </div>

              <div className="small">
                <div className="fw-bold text-primary">
                  মোহাম্মদ ইসমাইল আলম (২২২৫৫৫)
                </div>
                <div className="text-muted">সহকারী প্রোগ্রামার</div>
                <div className="text-muted">জনপ্রশাসন মন্ত্রণালয়</div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">ই-মেইল</label>
            <input
              type="text"
              className="form-control bg-light"
              readonly
              disabled="{isReadOnly}"
              value="mohammadismailalam89@gmail.com"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">
              প্রতিস্বাক্ষরকারীর অতীতে প্রকৃত কর্মকাল (হতে) *
            </label>
            <input
              type="date"
              className="form-control"
              defaultValue="2026-12-03"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">পর্যন্ত *</label>
            <input
              type="date"
              className="form-control"
              defaultValue="2026-12-05"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-bold">
              প্রযোজ্য ক্ষেত্রে প্রাক্তন পদবি
            </label>
            <select
              className="form-select bg-light"
              defaultValue="সহকারী প্রোগ্রামার"
              disabled="{isReadOnly}"
            >
              <option value="সহকারী প্রোগ্রামার">
                সহকারী প্রোগ্রামার — জনপ্রশাসন মন্ত্রণালয়
              </option>
              <option value="যুগ্মসচিব">
                যুগ্মসচিব — জনপ্রশাসন মন্ত্রণালয়
              </option>
            </select>
          </div>
        </div>

        <!-- ৩. আংশিক গোপনীয় অনুবেদন -->
        <p className="small fw-bold mb-3 mt-5">
          ৩। আংশিক গোপনীয় অনুবেদন ক্ষেত্রে বিবেচ্য বছরে আর কোনো আংশিক গোপনীয়
          অনুবেদন প্রযোজ্য না হলে তার মেয়াদ ও কারণ ব্যাখ্যা:
        </p>

        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label small text-muted">
              ১) শুরুর তারিখ
            </label>
            <input
              type="date"
              className="form-control"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small text-muted"> শেষের তারিখ </label>
            <input
              type="date"
              className="form-control"
              disabled="{isReadOnly}"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small text-muted">
              এসিআর প্রযোজ্য না হওয়ার কারণ
            </label>
            <select
              className="form-select bg-light"
              defaultValue=""
              disabled="{isReadOnly}"
            >
              <option value="">এসিআর প্রযোজ্য না হওয়ার কারণ বাছাই করুন</option>
              <option value="ছুটি">ছুটি</option>
              <option value="বদলি">বদলি</option>
              <option value="প্রশিক্ষণ">প্রশিক্ষণ</option>
            </select>
          </div>
        </div>

        <!-- সংযুক্তি -->
        <div className="mb-4" style=${{ maxWidth: 420 }}>
          <label className="form-label small fw-bold">সংযুক্তি</label>

          <input
            type="file"
            className="form-control form-control-sm"
            multiple
            disabled=${isReadOnly}
          />

          <div className="form-text small">ফাইলের সর্বোচ্চ সাইজ ৪ এমবি</div>
        </div>

        <!-- স্বাক্ষর ব্লক -->
        <div className="d-flex justify-content-end mt-4 pt-2">
          <div className="text-center small">
            <div
              className="fst-italic text-primary fw-semibold mb-1"
              style=${{ fontSize: "16px" }}
            >
              ${officer.name}
            </div>

            <div className="text-muted" style=${{ fontSize: "11px" }}>
              ১৩/১২/২০২৬
            </div>

            <div className="fw-bold">${officer.name}</div>
            <div>${officer.designation}</div>
            <div>${officer.ministry}</div>
            <div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</div>
          </div>
        </div>

        <!-- নেভিগেশন বাটন -->
        <div className="d-flex justify-content-end mt-4">
          <button className="btn btn-primary px-4" onClick=${onNext}>
            পরবর্তী
          </button>
        </div>
      </div>
    `;
  }

  window.GEMS.components.Step2Officers = Step2Officers;
})();
