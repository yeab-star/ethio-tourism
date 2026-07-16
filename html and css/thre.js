const googleMap = document.getElementById("googleMap");
const staticMap = document.getElementById("staticMap");
const showMapBtn = document.getElementById("showMap");
const showImageBtn = document.getElementById("showImage");

// Function to switch maps with animation
function showMap(selected, other, btnActive, btnInactive) {
  other.classList.remove("show");
  setTimeout(() => {
    other.style.display = "none";
    selected.style.display = "block";
    setTimeout(() => selected.classList.add("show"), 10);
  }, 300);
  btnActive.classList.add("active");
  btnInactive.classList.remove("active");
}

showMapBtn.addEventListener("click", () => {
  showMap(googleMap, staticMap, showMapBtn, showImageBtn);
});

showImageBtn.addEventListener("click", () => {
  showMap(staticMap, googleMap, showImageBtn, showMapBtn);
});

// Show Google Map first on load
googleMap.style.display = "block";
setTimeout(() => googleMap.classList.add("show"), 10);
showMapBtn.classList.add("active");

