
document.addEventListener("DOMContentLoaded", function () {

    // Display the current year in the footer
    const footerParagraphs = document.querySelectorAll("footer p");

    if (footerParagraphs.length > 0) {
        footerParagraphs[footerParagraphs.length - 1].innerHTML =
            "&copy; " + new Date().getFullYear() +
            " Digital Citizenship Project";
    }

    // Highlight the current page in the navigation
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function(link) {
        if (link.getAttribute("href") === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });

});
