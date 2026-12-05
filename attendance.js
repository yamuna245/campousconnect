const form = document.getElementById("attendanceForm");
form.addEventListener("submit", event => {
  event.preventDefault();
  const total = Number(document.getElementById("total").value);
  const present = Number(document.getElementById("present").value);
  const result = document.getElementById("attendanceResult");
  if (!Number.isInteger(total) || !Number.isInteger(present) || total < 1 || present < 0 || present > total) {
    result.textContent = "Please enter valid class counts.";
    return;
  }
  const percent = present / total * 100;
  result.textContent = percent.toFixed(2) + "% - " +
    (percent >= 75 ? "Demo target met" : "Below demo target");
});
