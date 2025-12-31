if (!localStorage.getItem("Hospital")) {
  localStorage.setItem("Hospital", JSON.stringify([]));
  localStorage.setItem("Bank", JSON.stringify([]));
  localStorage.setItem("Restaurant", JSON.stringify([]));
}
