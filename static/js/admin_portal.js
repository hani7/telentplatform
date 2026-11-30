document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".mobile-menu");
  const sidebar = document.querySelector(".admin-sidebar");
  if (!menu || !sidebar) return;
  menu.addEventListener("click", () => sidebar.classList.toggle("open"));
  document.addEventListener("click", (event) => {
    if (window.innerWidth <= 700 && sidebar.classList.contains("open") && !sidebar.contains(event.target) && !menu.contains(event.target)) {
      sidebar.classList.remove("open");
    }
  });
});
