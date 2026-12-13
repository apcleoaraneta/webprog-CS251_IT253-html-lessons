// GALLERY PANNING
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

// ABOUT ME VUE COMPONENT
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
        <div :class="card.dark ? 'hover-card p-4 rounded-4 bg-dark text-white d-flex flex-column flex-fill' : 'hover-card p-4 rounded-4 border bg-white d-flex flex-column flex-fill'">
            <p v-for="(text, index) in card.paragraphs"
               :key="index"
               :class="card.dark ? 'fs-6 text-white-50 lh-base mb-3' : 'fs-6 text-body-secondary lh-base mb-3'">
                {{ text }}
            </p>
            <h2 :class="card.dark ? 'display-5 fw-medium mt-auto mb-0 text-white' : 'display-5 fw-medium mt-auto mb-0'">
                {{ card.title }}
            </h2>
        </div>
    `
});

aboutMeApp.mount("#about-app");

// HOVER EFFECT
document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".hover-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}, { passive: true });

// GUESTBOOK
const GUESTBOOK_STORAGE_KEY = "leo_guestbook_entries_v1";

const guestbookApp = createApp({
    data() {
        return {
            newEntry: {
                name: "",
                role: "",
                message: ""
            },
            entries: []
        };
    },
    mounted() {
        try {
            const saved = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    this.entries = parsed;
                }
            }
        } catch (err) {
            console.error("Failed to load guestbook entries:", err);
        }
    },
    watch: {
        entries: {
            deep: true,
            handler(updated) {
                try {
                    localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(updated));
                } catch (err) {
                    console.error("Failed to save guestbook entries:", err);
                }
            }
        }
    },
    methods: {
        addEntry() {
            if (!this.newEntry.name || !this.newEntry.message) return;

            this.entries.unshift({
                id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
                name: this.newEntry.name,
                role: this.newEntry.role,
                message: this.newEntry.message,
                createdAt: new Date().toISOString()
            });

            this.newEntry.name = "";
            this.newEntry.role = "";
            this.newEntry.message = "";
        },
        deleteEntry(id) {
            this.entries = this.entries.filter((entry) => entry.id !== id);
        },
        clearEntries() {
            this.entries = [];
        }
    }
});

guestbookApp.component("guestbook-entry", {
    props: ["entry"],
    emits: ["remove"],
    methods: {
        formatDate(isoString) {
            return new Date(isoString).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric"
            });
        }
    },
    template: `
        <article class="card hover-card border rounded-4 p-4">
            <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <h3 class="h6 fw-bold mb-0">{{ entry.name }}</h3>
                    <span v-if="entry.role" class="badge text-bg-light border text-body-secondary">
                        {{ entry.role }}
                    </span>
                </div>
                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                    <span class="guestbook-date">{{ formatDate(entry.createdAt) }}</span>
                    <button
                        type="button"
                        class="guestbook-delete-btn"
                        @click="$emit('remove', entry.id)"
                        aria-label="Delete entry"
                        title="Remove entry"
                    >&times;</button>
                </div>
            </div>
            <p class="text-body-secondary small mb-0 guestbook-message">{{ entry.message }}</p>
        </article>
    `
});

guestbookApp.mount("#guestbook-app");
