// Highlight the nav link for the section you're looking at
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((section) => observer.observe(section));

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
