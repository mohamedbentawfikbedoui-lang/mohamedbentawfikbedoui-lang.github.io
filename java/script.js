document.addEventListener("DOMContentLoaded", function() {
    window.changeImage = function(element) {
        const mainImg = document.getElementById("main-gallery-img");
        const caption = document.getElementById("image-caption");
        if (mainImg && caption) {
            mainImg.src = element.src.replace('&w=150', '&w=800');
            caption.innerText = element.alt;
            document.querySelectorAll(".thumb").forEach(thumb => {
                thumb.classList.remove("active");
            });
            element.classList.add("active");
        }
    };
    const btnInfo = document.getElementById("btn-info");
    const infoText = document.getElementById("info-text");
    if (btnInfo && infoText) {
        btnInfo.addEventListener("click", function() {
            if (infoText.classList.contains("d-none")) {
                infoText.classList.remove("d-none");
                btnInfo.innerText = "Fermer les détails";
                btnInfo.classList.replace("btn-warning", "btn-secondary");
            } else {
                infoText.classList.add("d-none");
                btnInfo.innerText = "Savoir plus sur la fabrication";
                btnInfo.classList.replace("btn-secondary", "btn-warning");
            }
        });
    }
});
