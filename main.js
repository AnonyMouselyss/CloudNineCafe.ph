// MENU FILTER FUNCTION
const categoryButtons = document.querySelectorAll(".category-btn");
const menuItems = document.querySelectorAll(".menu-item");

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    
    // remove active from all
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    
    // add active to clicked
    button.classList.add("active");

    const category = button.getAttribute("data-category");

    menuItems.forEach(item => {
      const itemCategory = item.getAttribute("data-category");

      if (category === "all" || category === itemCategory) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});


// SEARCH FUNCTION
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {
  const searchValue = searchInput.value.toLowerCase();

  menuItems.forEach(item => {
    const title = item.querySelector("h3").textContent.toLowerCase();

    if (title.includes(searchValue)) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
});


// MOBILE MENU TOGGLE
const mobileToggle = document.getElementById("mobileMenuToggle");
const nav = document.getElementById("nav");

mobileToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});


// ACTIVE NAV LINK ON SCROLL (extra pogi points 😎)
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});