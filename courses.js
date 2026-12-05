const search = document.getElementById("courseSearch");
const cards = document.querySelectorAll("#courseList article");
search.addEventListener("input", () => {
  cards.forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(search.value.toLowerCase().trim());
  });
});
