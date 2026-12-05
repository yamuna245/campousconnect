const form = document.getElementById("profileForm");
const studentName = document.getElementById("studentName");
const department = document.getElementById("department");
const result = document.getElementById("profileResult");
const saved = JSON.parse(localStorage.getItem("campusProfile") || "null");
if (saved) {
  studentName.value = saved.name;
  department.value = saved.department;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const profile = { name: studentName.value.trim(), department: department.value.trim() };
  if (!profile.name || !profile.department) return;
  localStorage.setItem("campusProfile", JSON.stringify(profile));
  result.textContent = "Profile saved: " + profile.name + " - " + profile.department;
});
