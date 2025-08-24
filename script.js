window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const content = document.getElementById("content");
  
    // Wait for animation (2s), then show website
    setTimeout(() => {
      loader.style.display = "none";
      content.classList.remove("hidden");
    }, 2200);
  });
  