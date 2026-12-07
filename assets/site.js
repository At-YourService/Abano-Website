(function () {
  var nav = document.querySelector(".mobile_nav");
  var menu = document.getElementById("mobile_menu");
  var bar = document.querySelector(".mobile_menu_bar_toggle");
  if (nav && menu && bar) {
    menu.style.display = "none";
    bar.addEventListener("click", function () {
      var open = nav.classList.toggle("opened");
      nav.classList.toggle("closed", !open);
      menu.style.display = open ? "block" : "none";
    });
  }
  // Apply buttons: the address is assembled on click so it never appears
  // as plain text in the HTML or in this file (keeps scrapers/spam bots away).
  var parts = ["jobs", "abano", "be"];
  var apply = document.querySelectorAll("a[data-mail=apply]");
  for (var i = 0; i < apply.length; i++) {
    apply[i].addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "mail" + "to:" + parts[0] + String.fromCharCode(64) + parts[1] + "." + parts[2];
    });
  }
})();
