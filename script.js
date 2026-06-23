function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function addData() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const status = document.getElementById("status");

  if (!name || !email) {
    status.innerText = "❌ Invalid Input!";
    return;
  }

  if (!isValidEmail(email)) {
    status.innerText = "❌ Invalid Email Format!";
    return;
  }

  // Check duplicate
  let exists = database.some(entry => entry.email === email);

  if (exists) {
    duplicateCount++;
    localStorage.setItem("duplicates", duplicateCount);
    status.innerText = "⚠️ Duplicate Data Detected!";
    updateStats();
    return;
  }

  const newEntry = { name, email };

  database.push(newEntry);
  localStorage.setItem("database", JSON.stringify(database));

  status.innerText = "✅ Data Added Successfully!";
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  updateUI();
}

function updateUI() {
  const list = document.getElementById("dataList");
  list.innerHTML = "";

  database.forEach(item => {
    let div = document.createElement("div");
    div.className = "data-item";
    div.innerText = item.name + " - " + item.email;
    list.appendChild(div);
  });

  updateStats();
}

function updateStats() {
  document.getElementById("total").innerText = database.length;
  document.getElementById("duplicates").innerText = duplicateCount;
}

updateUI();