const today = document.getElementById("today");
const themeBtn = document.getElementById("themeBtn");

today.textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});

function updateTheme() {
  const dark = document.body.classList.contains("dark");
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
}

if (localStorage.getItem("campusTheme") === "dark") {
  document.body.classList.add("dark");
}
updateTheme();
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("campusTheme",
    document.body.classList.contains("dark") ? "dark" : "light");
  updateTheme();
});
