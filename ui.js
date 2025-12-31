function selectQueue(name) {
  localStorage.setItem("selectedQueue", name);
  window.location.href = "join.html";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
