const results = [
  {
    "method": "Retriever + Localizer",
    "university": [
      "29.52",
      "63.95",
      "95.61"
    ],
    "geors": [
      "7.16",
      "22.48",
      "50.34"
    ]
  },
  {
    "method": "Fixed policy",
    "university": [
      "29.92",
      "64.13",
      "96.17"
    ],
    "geors": [
      "7.49",
      "23.18",
      "52.01"
    ]
  },
  {
    "method": "Qwen2.5-VL-7B (zero-shot)",
    "university": [
      "29.74",
      "63.63",
      "95.57"
    ],
    "geors": [
      "7.24",
      "22.89",
      "51.17"
    ]
  },
  {
    "method": "EGL-Agent",
    "university": [
      "30.16",
      "64.77",
      "96.26"
    ],
    "geors": [
      "7.68",
      "23.66",
      "52.76"
    ]
  },
  {
    "method": "Oracle",
    "university": [
      "31.08",
      "65.35",
      "96.47"
    ],
    "geors": [
      "8.25",
      "24.26",
      "53.10"
    ]
  }
];
const caseButtons = document.querySelectorAll("[data-case]");
const panels = document.querySelectorAll("[data-panel]");

caseButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.case;
    for (const panel of panels) {
      panel.src = `case-${selected}-${panel.dataset.panel}.webp`;
    }
    caseButtons.forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    document.querySelector("#case-status").textContent = `Showing case ${selected}.`;
  });
});

const dataset = document.querySelector("#dataset");
const body = document.querySelector("#result-rows");

function renderResults() {
  const selected = dataset.value;
  body.replaceChildren();
  for (const record of results) {
    const row = body.insertRow();
    if (record.method === "EGL-Agent") row.classList.add("ours");
    if (record.method === "Oracle") row.classList.add("oracle");
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = record.method;
    row.append(heading);
    for (const value of record[selected]) row.insertCell().textContent = `${value}%`;
  }
  const label = dataset.selectedOptions[0].textContent;
  document.querySelector("#table-caption").textContent = `${label} end-to-end recall in percent`;
  const change = Number(results[3][selected][2]) - Number(results[0][selected][2]);
  document.querySelector("#gain").textContent =
    `EGL-Agent improves R@200 by ${change.toFixed(2)} percentage points over Retriever + Localizer on ${label}.`;
}

dataset.addEventListener("change", renderResults);
renderResults();
const copyBibtex = document.querySelector("#copy-bibtex");
if (navigator.clipboard?.writeText) {
  copyBibtex.hidden = false;
  copyBibtex.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector("#bibtex code").textContent);
      copyBibtex.textContent = "Copied";
    } catch {
      copyBibtex.textContent = "Select the citation to copy";
    }
  });
}
