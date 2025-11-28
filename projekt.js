function toggleDarkMode() {
  if (document.body.style.backgroundColor === "rgb(30, 30, 30)") {
    document.body.style.backgroundColor = "#f5f5f5";
    document.body.style.color = "#333";
    event.target.textContent = "Svart";
    localStorage.setItem("darkmode", "disabled");
  } else {
    document.body.style.backgroundColor = "#1e1e1e";  // mörkgrått
    document.body.style.color = "#e0e0e0";                  // ljusgrå text
    event.target.textContent = "Vit";
    localStorage.setItem("darkmode", "enabled");
  }
}

if (localStorage.getItem("darkmode") === "enabled") {
  document.body.style.backgroundColor = "#1e1e1e";
  document.body.style.color = "#e0e0e0";
  document.querySelector("button").textContent = "Skicka";
}
