const reveal = document.getElementById("qo-reveal");
const pages = reveal.parentElement;

function updateComparison() {
  const before = reveal.valueAsNumber;
  pages.style.setProperty("--split", before + "%");
  pages.classList.toggle("split", before > 0 && before < 100);
  reveal.setAttribute("aria-valuetext", `${before}% before, ${100 - before}% after`);
}

reveal.addEventListener("input", updateComparison);
updateComparison();
pages.classList.add("interactive");
reveal.hidden = false;
reveal.labels[0].hidden = false;
