function toggleOther(value) {
  document.getElementById("higherOther").style.display =
    value === "other" ? "block" : "none";
}

function generatePreview() {
  const name = document.getElementById("name").value || "$Name$";
  const designation = document.getElementById("designation").value || "$Designation$";
  const reason = document.getElementById("reason").value || "$reason$";
  const dateTo = document.getElementById("dateFrom").value || "$to date$";
  const undersigned = document.getElementById("undersigned").value || "$undersigned_designation$";
  const higher = document.getElementById("higher").value === "other"
    ? document.getElementById("higherOther").value || "Other"
    : document.getElementById("higher").value;

  const previewText = `
    It is respectfully submitted that <strong>${name}</strong>, ${designation} of this Court,has intimated to the undersigned by telephonic message that he will not be able to attend the office today i.e. on <strong>${dateTo}</strong> due to <strong>${reason}</strong>.<br><br>
    <br>
    ${undersigned}<br><br>
    <br><br>
    I/C Director I.T. (Software)<br><br>
    <br>I/C Director General (I.T.)<br><br><br>
    ${higher}<br>
  `;
  document.getElementById("bodyText").innerHTML = previewText;
}

function printPaper() {
  generatePreview(); // Ensure latest data
  window.print();
}
 function downloadPDF() {
  generatePreview(); // ensure latest data

  const element = document.getElementById("paper");

  // Define options for accurate scaling and layout
  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5], // top, left, bottom, right
    filename: "Intimation.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 3,            // higher scale = sharper text
      useCORS: true,       // allow local images if any
      letterRendering: true,
      scrollY: 0,
      windowWidth: element.scrollWidth
    },
    jsPDF: {
      unit: "in",
      format: [8.5, 13.9], // ✅ true legal page
      orientation: "portrait"
    }
  };

  // Force fixed width so PDF matches print scale
  element.style.width = "8.5in";
  element.style.minHeight = "13.9in";
  element.style.margin = "0 auto";
  element.style.padding = "1in";

  // Generate and save
  html2pdf().set(opt).from(element).save();
}


