
const quotes = [
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain",
        category: "A LITTLE PERSPECTIVE"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela",
        category: "A LITTLE MOTIVATION"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "A LITTLE WISDOM"
    },
    {
        text: "Happiness depends upon ourselves.",
        author: "Aristotle",
        category: "A LITTLE PERSPECTIVE"
    },
    {
        text: "The best way out is always through.",
        author: "Robert Frost",
        category: "A LITTLE MOTIVATION"
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt",
        category: "A LITTLE WISDOM"
    },
    {
        text: "Small steps every day lead to big results.",
        author: "Unknown",
        category: "A LITTLE MOTIVATION"
    },
    {
        text: "Life is really simple, but we insist on making it complicated.",
        author: "Confucius",
        category: "A LITTLE PERSPECTIVE"
    }
];

const fallbackJokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "Why did the computer go to the doctor? Because it had a virus!",
    "What do you call a bear with no teeth? A gummy bear!",
    "Why was the math book sad? Because it had too many problems!",
    "What do you call fake spaghetti? An impasta!",
    "Why did the bicycle fall over? Because it was two-tired!",
    "What do you call a sleeping dinosaur? A dino-snore!",
    "Why can't your nose be 12 inches long? Because then it would be a foot!"
];

const quoteText = document.getElementById("quoteText");
const author = document.getElementById("author");
const category = document.getElementById("category");
const number = document.getElementById("number");

const quotesTab = document.getElementById("quotesTab");
const jokesTab = document.getElementById("jokesTab");

const newBtn = document.getElementById("newBtn");
const newBtnText = document.getElementById("newBtnText");

const copyBtn = document.getElementById("copyBtn");
const saveBtn = document.getElementById("saveBtn");

const savedBtn = document.getElementById("savedBtn");
const savedCount = document.getElementById("savedCount");

const savedPanel = document.getElementById("savedPanel");
const savedItems = document.getElementById("savedItems");

let currentMode = "quotes";
let currentItem = null;
let currentNumber = 0;

let saved = JSON.parse(localStorage.getItem("goodmoodSaved")) || [];

// DISPLAY ITEM

function displayItem(text, authorName, categoryName) {

    currentItem = {
        text: text,
        author: authorName,
        category: categoryName,
        mode: currentMode
    };

    quoteText.textContent = text;
    author.textContent = authorName ? "— " + authorName : "";

    category.textContent = categoryName;

    currentNumber++;

    number.textContent = "№ " +
        String(currentNumber).padStart(2, "0");

    document.querySelector(".quote-card").style.animation = "none";

    void document.querySelector(".quote-card").offsetWidth;

    document.querySelector(".quote-card").style.animation =
        "appear 0.35s ease";
}

// GENERATE QUOTE

function generateQuote() {

    let randomIndex = Math.floor(Math.random() * quotes.length);

    const quote = quotes[randomIndex];

    displayItem(
        '"' + quote.text + '"',
        quote.author,
        "❝ " + quote.category
    );
}

// GENERATE JOKE

async function generateJoke() {

    quoteText.textContent = "Finding a good joke...";
    author.textContent = "";
    category.textContent = "☺ A LITTLE LAUGH";

    try {

        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Any?safe-mode&type=single"
        );

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();

        if (data.error) {
            throw new Error("Joke not found");
        }

        displayItem(
            data.joke,
            "A random joke",
            "☺ A LITTLE LAUGH"
        );

    } catch (error) {

        const randomIndex = Math.floor(
            Math.random() * fallbackJokes.length
        );

        displayItem(
            fallbackJokes[randomIndex],
            "A random joke",
            "☺ A LITTLE LAUGH"
        );
    }
}

// SWITCH TABS

quotesTab.addEventListener("click", () => {

    currentMode = "quotes";

    quotesTab.classList.add("active");
    jokesTab.classList.remove("active");

    newBtnText.textContent = "New quote";

    document.querySelector(".quote-card").style.background =
        "#e8ddf8";

    generateQuote();
});

jokesTab.addEventListener("click", () => {

    currentMode = "jokes";

    jokesTab.classList.add("active");
    quotesTab.classList.remove("active");

    newBtnText.textContent = "New joke";

    document.querySelector(".quote-card").style.background =
        "#ffe4d6";

    generateJoke();
});

// NEW BUTTON

newBtn.addEventListener("click", () => {

    if (currentMode === "quotes") {
        generateQuote();
    } else {
        generateJoke();
    }

});

// COPY

copyBtn.addEventListener("click", async () => {

    if (!currentItem) return;

    const text = currentItem.text +
        (currentItem.author ? "\n" + currentItem.author : "");

    try {
        await navigator.clipboard.writeText(text);

        copyBtn.textContent = "✓ Copied!";

        setTimeout(() => {
            copyBtn.textContent = "▢ Copy";
        }, 1500);

    } catch (error) {
        alert("Unable to copy. Please try again.");
    }

});

// SAVE

saveBtn.addEventListener("click", () => {

    if (!currentItem) return;

    const alreadySaved = saved.some(item =>
        item.text === currentItem.text
    );

    if (alreadySaved) {
        saveBtn.textContent = "✓ Saved";
        return;
    }

    saved.push(currentItem);

    localStorage.setItem(
        "goodmoodSaved",
        JSON.stringify(saved)
    );

    updateSaved();

    saveBtn.textContent = "✓ Saved";

    setTimeout(() => {
        saveBtn.textContent = "♧ Save";
    }, 1500);

});

// UPDATE SAVED COUNT

function updateSaved() {

    savedCount.textContent = saved.length;

    savedItems.innerHTML = "";

    if (saved.length === 0) {

        savedItems.innerHTML =
            '<p class="empty-message">Nothing saved yet.</p>';

        return;
    }

    saved.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "saved-item";

        const text = document.createElement("p");
        text.textContent = item.text;

        const info = document.createElement("small");
        info.textContent = item.author || "A random joke";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", () => {

            saved.splice(index, 1);

            localStorage.setItem(
                "goodmoodSaved",
                JSON.stringify(saved)
            );

            updateSaved();
        });

        div.append(text, info, document.createElement("br"), removeBtn);

        savedItems.appendChild(div);

    });

}

// OPEN SAVED PANEL

savedBtn.addEventListener("click", () => {

    savedPanel.classList.toggle("show");

    updateSaved();

});

document.getElementById("closeSaved").addEventListener(
    "click",
    () => {
        savedPanel.classList.remove("show");
    }
);

// INITIALIZE

updateSaved();
generateQuote();
