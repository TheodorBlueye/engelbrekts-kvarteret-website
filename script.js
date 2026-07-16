(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;

  var lastY = window.scrollY;
  var threshold = 10;

  window.addEventListener(
    "scroll",
    function () {
      var currentY = window.scrollY;
      if (Math.abs(currentY - lastY) < threshold) return;

      if (currentY > lastY && currentY > header.offsetHeight) {
        header.classList.add("header-hidden");
      } else {
        header.classList.remove("header-hidden");
      }
      lastY = currentY;
    },
    { passive: true }
  );
})();
