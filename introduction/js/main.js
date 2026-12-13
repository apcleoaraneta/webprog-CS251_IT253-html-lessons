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

const guestbookApp = createApp({});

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

guestbookApp.component("guestbook-board", {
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
    },
    template: `
        <div class="row g-4 align-items-stretch">
            <div class="col-lg-5">
                <div class="card hover-card border rounded-4 p-4 h-100">
                    <h3 class="h5 fw-bold mb-1">Sign the Guestbook</h3>
                    <p class="text-body-secondary small mb-3">
                        Thoughts, feedback, or just saying hello. Entries are saved locally in your browser.
                    </p>

                    <form @submit.prevent="addEntry" class="d-flex flex-column gap-3 flex-fill">
                        <div>
                            <label for="gb-name" class="guestbook-label mb-1">Name *</label>
                            <input id="gb-name" v-model.trim="newEntry.name" type="text" maxlength="50"
                                class="form-control guestbook-input" placeholder="Your name" required>
                        </div>

                        <div>
                            <label for="gb-role" class="guestbook-label mb-1">Role / Affiliation</label>
                            <input id="gb-role" v-model.trim="newEntry.role" type="text" maxlength="40"
                                class="form-control guestbook-input"
                                placeholder="Classmate, Visitor, Developer...">
                        </div>

                        <div class="flex-fill d-flex flex-column">
                            <label for="gb-message" class="guestbook-label mb-1">Message *</label>
                            <textarea id="gb-message" v-model.trim="newEntry.message" rows="3" maxlength="280"
                                class="form-control guestbook-input flex-fill"
                                placeholder="Write a short note..." required></textarea>
                            <div class="text-end guestbook-char-count mt-1">
                                {{ newEntry.message.length }}/280
                            </div>
                        </div>

                        <button type="submit" class="btn guestbook-submit w-100 mt-auto">
                            Post Entry
                        </button>
                    </form>
                </div>
            </div>

            <div class="col-lg-7 d-flex flex-column">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <span class="guestbook-eyebrow mb-0">
                        {{ entries.length }} {{ entries.length === 1 ? 'Entry' : 'Entries' }}
                    </span>
                    <button v-if="entries.length > 0" type="button" class="btn btn-sm guestbook-clear-btn"
                        @click="clearEntries">
                        Clear All
                    </button>
                </div>

                <div v-if="entries.length === 0" class="card border rounded-4 p-4 text-center my-auto">
                    <p class="text-body-secondary small mb-0">
                        No notes yet. Be the first to sign the guestbook.
                    </p>
                </div>

                <div v-else class="guestbook-list d-flex flex-column gap-3 pe-lg-1">
                    <guestbook-entry v-for="entry in entries" :key="entry.id" :entry="entry"
                        @remove="deleteEntry">
                    </guestbook-entry>
                </div>
            </div>
        </div>
    `
});

guestbookApp.mount("#guestbook-app");

// HOBBIES SHOWCASE
const hobbiesApp = createApp({});

hobbiesApp.component("hobbies-showcase", {
    data() {
        return {
            activeTab: "anime",
            selectedBookIndex: 0,
            animeList: [
                {
                    title: "Gintama",
                    cover: "assets/gintama.png",
                    cutout: "assets/gintama-cutout.png"
                },
                {
                    title: "One Piece",
                    cover: "assets/demalo.png",
                    cutout: "assets/demalo-cutout.png"
                },
                {
                    title: "Yu Yu Hakusho",
                    cover: "assets/YuYu%20Hakusho.png",
                    cutout: "assets/toguro-cutout.png"
                }
            ],
            booksList: [
                {
                    title: "Crime and Punishment",
                    author: "Fyodor Dostoevsky",
                    cover: "assets/crime%20and%20punishment.png",
                    quote: "Pain and suffering are always inevitable for a large intelligence and a deep heart."
                },
                {
                    title: "The Alchemist",
                    author: "Paulo Coelho",
                    cover: "assets/the%20alchemist.png",
                    quote: "And, when you want something, all the universe conspires in helping you to achieve it."
                },
                {
                    title: "Man's Search for Meaning",
                    author: "Viktor E. Frankl",
                    cover: "assets/man's%20search%20for%20meaning.png",
                    quote: "Everything can be taken from a man but one thing: the last of the human freedoms, to choose one's attitude in any given set of circumstances."
                }
            ]
        };
    },
    computed: {
        selectedBook() {
            return this.booksList[this.selectedBookIndex];
        }
    },
    template: `
        <div>
            <div class="hobbies-header">
                <div class="hobby-tabs" role="tablist" aria-label="Hobbies category">
                    <button
                        type="button"
                        role="tab"
                        class="hobby-tab"
                        :class="{ active: activeTab === 'anime' }"
                        :aria-selected="activeTab === 'anime'"
                        @click="activeTab = 'anime'"
                    >Anime</button>
                    <button
                        type="button"
                        role="tab"
                        class="hobby-tab"
                        :class="{ active: activeTab === 'books' }"
                        :aria-selected="activeTab === 'books'"
                        @click="activeTab = 'books'"
                    >Books</button>
                </div>
            </div>

            <div v-if="activeTab === 'anime'" class="anime-row">
                <article v-for="item in animeList" :key="item.title" class="pop-card">
                    <div class="pop-wrapper">
                        <img :src="item.cover" :alt="item.title + ' cover'" class="pop-cover">
                    </div>
                    <img :src="item.cutout" :alt="item.title + ' character'" class="pop-character">
                    <h3 class="pop-title">{{ item.title }}</h3>
                </article>
            </div>

            <div v-else class="books-layout">
                <div class="books-row">
                    <button
                        v-for="(book, idx) in booksList"
                        :key="book.title"
                        type="button"
                        class="book-btn"
                        :class="{ selected: selectedBookIndex === idx }"
                        @click="selectedBookIndex = idx"
                    >
                        <img :src="book.cover" :alt="book.title + ' cover'">
                        <span>{{ book.title }}</span>
                    </button>
                </div>

                <aside class="book-quote-panel">
                    <blockquote>"{{ selectedBook.quote }}"</blockquote>
                    <span class="book-quote-author">{{ selectedBook.author }} / {{ selectedBook.title }}</span>
                </aside>
            </div>
        </div>
    `
});

hobbiesApp.mount("#hobbies-app");
