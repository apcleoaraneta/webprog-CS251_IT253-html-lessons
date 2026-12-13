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



const { createApp } = Vue;

const aboutMeApp = createApp({
    data() {
        return {
            aboutMe: [
                {
                    title: "About Me",
                    dark: false,
                    paragraphs: [
                        "I'm Leo Donn Araneta, a Computer Science student at Asia Pacific College with an interest in software development, artificial intelligence, and automation. I enjoy exploring new technologies and turning ideas into practical projects, whether through school activities, personal projects, or hackathons. I'm particularly interested in how AI can be integrated into software to solve real-world problems and make processes more efficient.",
                        "I believe the best way to learn is by building things, understanding how they work, and continuously improving them."
                    ]
                },

                {
                    title: "Goals",
                    dark: true,
                    paragraphs: [
                        "My goal is to pursue a career in AI automation, software engineering, or the SAP field. I'm still open to exploring different opportunities within these fields as I continue developing my technical skills, expanding my knowledge, and discovering where my interests and strengths can take me."
                    ]
                }
            ]
        };
    }
});

aboutMeApp.component("about-card", {
    props: ["card"],
    template: `
        <div class="col-lg-6">
            <div :class="card.dark ? 'hover-card p-4 rounded-4 bg-dark text-white h-100 d-flex flex-column' : 'hover-card p-4 rounded-4 border bg-white h-100 d-flex flex-column'">
                <p v-for="(text, index) in card.paragraphs"
                   :key="index"
                   :class="card.dark ? 'fs-6 text-white-50 lh-base mb-3' : 'fs-6 text-body-secondary lh-base mb-3'">
                    {{ text }}
                </p>
                <h2 :class="card.dark ? 'display-5 fw-medium mt-auto mb-0 text-white' : 'display-5 fw-medium mt-auto mb-0'">
                    {{ card.title }}
                </h2>
            </div>
        </div>
    `
});

aboutMeApp.mount("#about-app");




// HOVER EFFECT
document.addEventListener("mousemove", (e) => {
    document.querySelectorAll(".hover-card").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
});
