// close the mobile menu after clicking a link
const menu = document.getElementById("mainMenu");

document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getInstance(menu).hide();
    }
  });
});
