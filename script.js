
document.addEventListener("DOMContentLoaded", function () {

    // Highlight the current page in the navigation bar
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // Add a simple entrance effect to the content cards
    const cards = document.querySelectorAll(".info-card");

    cards.forEach(function (card, index) {
        card.style.opacity = "0";
        card.style.transform = "translateY(15px)";

        setTimeout(function () {
            card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 150 * index);
    });

    // jQuery enhancement, when the library is available
    if (window.jQuery) {
        $(function () {
            $(".nav-links a").on("mouseenter", function () {
                $(this).css("transition", "color 0.3s ease");
            });

            $(".info-card").on("mouseenter", function () {
                $(this).addClass("card-hover");
            });

            $(".info-card").on("mouseleave", function () {
                $(this).removeClass("card-hover");
            });
        });
    }

    console.log("Sanvi's portfolio website loaded successfully!");
});
