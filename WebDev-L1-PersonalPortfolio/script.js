const menuToggle =
  document.querySelector(
    ".menu-toggle",
  );

const navLinks =
  document.querySelector(
    ".nav-links",
  );

const navItems =
  document.querySelectorAll(
    ".nav-links a",
  );
  const menuIcon =
    menuToggle.querySelector(
      "i",
    );

// Hamburger button
menuToggle.addEventListener(
  "click",
  function () {
    navLinks.classList.toggle(
      "active",
    );
    menuToggle.setAttribute(
      "aria-expanded",
      navLinks.classList.contains(
        "active",
      ),
    );
    menuIcon.classList.toggle(
      "fa-bars",
    );
    menuIcon.classList.toggle(
      "fa-xmark",
    );
  },
);

// Navigation links
navItems.forEach(
  function (
    item,
  ) {
    item.addEventListener(
      "click",
      function () {
        navLinks.classList.remove(
          "active",
        );
        menuToggle.setAttribute(
          "aria-expanded",
          "false",
        );

        menuIcon.classList.remove(
          "fa-xmark",
        );
        menuIcon.classList.add(
          "fa-bars",
        );
      },
    );
  },
);
