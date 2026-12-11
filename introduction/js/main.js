const viewport = document.getElementById("gallery-viewport");
const canvas = document.getElementById("gallery-canvas");

if (viewport && canvas) {
    viewport.addEventListener("mousemove", (e) => {
        const rect = viewport.getBoundingClientRect();
        const xDecimal = (e.clientX - rect.left) / rect.width;
        const yDecimal = (e.clientY - rect.top) / rect.height;

        const maxX = canvas.offsetWidth - rect.width;
        const maxY = canvas.offsetHeight - rect.height;

        const panX = maxX * xDecimal * -1;
        const panY = maxY * yDecimal * -1;

        canvas.animate(
            { transform: `translate(${panX}px, ${panY}px)` },
            { duration: 4000, fill: "forwards", easing: "ease" }
        );
    });
}