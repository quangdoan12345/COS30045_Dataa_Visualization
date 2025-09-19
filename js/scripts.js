document.addEventListener("DOMContentLoaded", () => {
  // Lấy ra phần "tên file" từ đường dẫn URL hiện tại
  // Ex: http/televisons.html -> current = televisions.html
  let currentPage = window.location.pathname.split("/").pop();

  // Nếu không có tên file (ví dụ chỉ mở "http://localhost/")
  // thì mặc định coi như đang ở "index.html"
  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Tìm tất cả các link trong thanh navbar
  const navLinks = document.querySelectorAll(".navbar a");

  // Duyệt qua từng link để so sánh với trang hiện tại
  navLinks.forEach(link => {
    const linkHref = link.getAttribute("href"); // lấy đường dẫn trong href
    if (linkHref === currentPage) {
      // Nếu trùng với trang hiện tại → thêm class "active"
      link.classList.add("active");
    }
  });
});
