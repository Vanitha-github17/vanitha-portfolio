// Loader hides once page fully loads
window.addEventListener("load", function () {
  document.getElementById("loader-wrapper").style.display = "none";
});

// Theme toggle logic
const toggleBtn = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") {
  document.body.classList.add("dark-mode");
  toggleBtn.innerText = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.innerText = "☀️"; localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.innerText = "🌙"; localStorage.setItem("theme", "light");
  }
});

// Switch between grid and masonry Projects layout
function switchLayout(type) {
  document.getElementById("grid-layout").classList.toggle("d-none", type!=='grid');
  document.getElementById("masonry-layout").classList.toggle("d-none", type!=='masonry');
}
