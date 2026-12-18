(() => {
    const base = "https://cdn.2237yh.net/imgs/header/";

    function show(url) {
        const banner = document.querySelector(".header-banner");
        if (!banner) {
            return;
        }
        banner.style.setProperty("--header-image", `url("${url}")`);
        banner.classList.add("has-image");
    }

    fetch(base + "index.json")
        .then((res) => (res.ok ? res.json() : []))
        .then((files) => {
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
        })
        .catch(() => {});
})();
