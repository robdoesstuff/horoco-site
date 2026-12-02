(function () {
  var button = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!button || !nav) return;

  function setOpen(open) {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      window.setTimeout(function () {
        setOpen(false);
      }, 0);
    });
  });
})();

(function () {
  var dialog = document.getElementById("demo-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  var opener = null;

  document.querySelectorAll("[data-demo]").forEach(function (trigger) {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      opener = trigger;
      dialog.showModal();
    });
  });

  dialog.querySelector("[data-demo-close]").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    var box = dialog.getBoundingClientRect();
    var outside = event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });

  dialog.addEventListener("close", function () {
    if (opener && opener.offsetParent !== null) {
      opener.focus();
    } else {
      var toggle = document.querySelector(".nav-toggle");
      if (toggle) toggle.focus();
    }
  });
})();
