document.addEventListener("DOMContentLoaded", function () {
  const discoverButton = document.querySelector(".discover-btn");

  if (discoverButton) {
    discoverButton.addEventListener("click", function () {
      console.log("Discover button clicked");
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  console.log("BioAgentX page loaded");
});