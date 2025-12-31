function joinQueue() {
  const name = document.getElementById("username").value.trim();
  const queue = localStorage.getItem("selectedQueue");

  if (!name) {
    alert("Enter your name");
    return;
  }

  let data = JSON.parse(localStorage.getItem(queue)) || [];
  data.push(name);
  localStorage.setItem(queue, JSON.stringify(data));

  alert("✅ Joined successfully!");
  window.location.href = "status.html";
}

