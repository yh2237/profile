(() => {
    const base = "/img/header/";
    const files = JSON.parse(document.currentScript.dataset.images);

    function show(url) {
        const banner = document.querySelector(".header-banner");
        if (!banner) {
            return;
        }
        banner.style.setProperty("--header-image", `url("${url}")`);
        banner.classList.add("has-image");
    }

    if (!files.length) {
        return;
    }
    const url = base + encodeURIComponent(files[Math.floor(Math.random() * files.length)]);
    const img = new Image();
    img.onload = () => {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", () => show(url));
        } else {
            show(url);
        }
    };
    img.src = url;
})();
