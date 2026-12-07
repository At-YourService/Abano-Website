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
  // Apply buttons: the address is stored scrambled (reversed) and only decoded in the
  // browser, so it never appears as plain text in the HTML or in this file.
  var scrambled = "eb.onaba@sboj";
  var address = scrambled.split("").reverse().join("");
  var apply = document.querySelectorAll("a[data-mail=apply]");
  for (var i = 0; i < apply.length; i++) {
    apply[i].textContent = address;
    apply[i].setAttribute("href", "mail" + "to:" + address);
    apply[i].style.setProperty("text-transform", "none", "important");
  }
})();
