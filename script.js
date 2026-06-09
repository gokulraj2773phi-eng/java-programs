const dailyChallenges = [
    {
        text: "Find the hidden chest behind the waterfall in Fontaine.",
        badge: "First Discovery",
        game: "Genshin Impact",
        difficulty: "Medium"
    },
    {
        text: "Locate the secret shrine behind the glowing lotus in the Wuthering skyfields.",
        badge: "Wuwa Veteran",
        game: "Wuthering Waves",
        difficulty: "Hard"
    },
    {
        text: "Discover the glowing memory node hidden in Stormveil Castle.",
        badge: "Elden Explorer",
        game: "Elden Ring",
        difficulty: "Hard"
    },
    {
        text: "Find the hidden alley entrance with neon graffiti in Night City.",
        badge: "Cyber Sleuth",
        game: "Cyberpunk 2077",
        difficulty: "Medium"
    }
];

const secretOfWeekData = {
    text: "A secret chest appears only after the third lightning strike at the waterfall in Fontaine.",
    game: "Genshin Impact",
    difficulty: "Hard"
};

const badges = [
    { name: "First Discovery", description: "Unlocked your first secret report." },
    { name: "Genshin Expert", description: "Shared 10 quality Genshin tips." },
    { name: "Wuwa Veteran", description: "Confirmed 5 Wuthering Waves discoveries." },
    { name: "Easter Egg Hunter", description: "Completed 3 seasonal secret challenges." },
    { name: "Community Hero", description: "Helped 20 players with location guides." }
];

const tipEntries = [
    {
        title: "Hidden Chest in Fontaine",
        description: "The chest is behind the lower waterfall near the east bridge. Confirmed by multiple hunters.",
        score: 48,
        game: "Genshin Impact"
    },
    {
        title: "Wuwa Secret Shrine",
        description: "Use the purple sigil to open the door. The chest is inside the floating arena.",
        score: 35,
        game: "Wuthering Waves"
    },
    {
        title: "Elden Ring Memory Node",
        description: "Look for the cracked wall in Stormveil and jump into the hidden cellar.",
        score: 22,
        game: "Elden Ring"
    }
];

const mapLocations = [
    { label: "Fontaine Waterfall Chest", type: "Rare", game: "Genshin Impact" },
    { label: "Wuthering Shrine Gate", type: "Legendary", game: "Wuthering Waves" },
    { label: "Stormveil Secret Cave", type: "Hidden", game: "Elden Ring" },
    { label: "Neon Alley Entrance", type: "Rare", game: "Cyberpunk 2077" }
];

const progressItems = [
    { game: "Genshin Impact", found: 84, total: 112, favorite: 4 },
    { game: "Wuthering Waves", found: 37, total: 55, favorite: 2 },
    { game: "Elden Ring", found: 62, total: 90, favorite: 1 },
    { game: "Cyberpunk 2077", found: 27, total: 40, favorite: 1 }
];

const loadDashboard = () => {
    const daily = dailyChallenges[new Date().getDate() % dailyChallenges.length];
    document.getElementById('dailyChallenge').textContent = daily.text;
    document.getElementById('challengeBadgeCount').textContent = 1;

    document.getElementById('secretOfWeek').textContent = secretOfWeekData.text;
    document.getElementById('secretDifficulty').textContent = secretOfWeekData.difficulty;
    document.getElementById('secretGame').textContent = secretOfWeekData.game;

    const badgeGrid = document.getElementById('badgeGrid');
    badges.forEach((badge) => {
        const card = document.createElement('div');
        card.className = 'badge-card';
        card.innerHTML = `
            <div class="badge-title">
                <h3>${badge.name}</h3>
                <span>★</span>
            </div>
            <p>${badge.description}</p>
        `;
        badgeGrid.appendChild(card);
    });

    const tipsList = document.getElementById('tipsList');
    tipEntries.sort((a, b) => b.score - a.score).forEach((tip, index) => {
        const tipCard = document.createElement('div');
        tipCard.className = 'tip-card';
        tipCard.innerHTML = `
            <header>
                <div>
                    <h3>${tip.title}</h3>
                    <small>${tip.game}</small>
                </div>
                <div class="tip-score">${tip.score} pts</div>
            </header>
            <p>${tip.description}</p>
            <div class="tip-actions">
                <button data-index="${index}" class="vote-up">👍</button>
                <button data-index="${index}" class="vote-down">👎</button>
            </div>
        `;
        tipsList.appendChild(tipCard);
    });

    const mapLocationsContainer = document.getElementById('mapLocations');
    mapLocations.forEach((location) => {
        const row = document.createElement('div');
        row.className = 'map-row';
        row.innerHTML = `<div><strong>${location.label}</strong><br><span>${location.game} • ${location.type}</span></div><span>${location.type}</span>`;
        mapLocationsContainer.appendChild(row);
    });

    const tracker = document.getElementById('progressTracker');
    progressItems.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'track-card';
        const percent = Math.round((item.found / item.total) * 100);
        card.innerHTML = `
            <h3>${item.game}</h3>
            <p>Found ${item.found}/${item.total} secrets • ${percent}% complete</p>
            <p>Favorites: ${item.favorite}</p>
        `;
        tracker.appendChild(card);
    });

    const completionPercent = Math.round(progressItems.reduce((sum, item) => sum + item.found / item.total, 0) / progressItems.length * 100);
    document.getElementById('completionPercent').textContent = `${completionPercent}%`;
};

const addSearchHandler = () => {
    const form = document.getElementById('searchForm');
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const game = document.getElementById('searchGame').value;
        const region = document.getElementById('searchRegion').value.trim();
        const difficulty = document.getElementById('searchDifficulty').value;
        const reward = document.getElementById('searchReward').value;

        alert(`Search filter applied:\nGame: ${game}\nRegion: ${region || 'Any'}\nDifficulty: ${difficulty}\nReward: ${reward}`);
    });
};

const addUploadHandler = () => {
    const uploadInput = document.getElementById('screenshotUpload');
    const preview = document.getElementById('uploadPreview');

    uploadInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) {
            preview.textContent = 'No screenshot selected.';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            preview.innerHTML = `<img src="${reader.result}" alt="Screenshot preview" style="max-width:100%; border-radius: 16px;">`;
        };
        reader.readAsDataURL(file);
    });
};

const addVoteHandlers = () => {
    const tipsList = document.getElementById('tipsList');
    tipsList.addEventListener('click', (event) => {
        if (!event.target.matches('button')) return;
        const button = event.target;
        const index = Number(button.dataset.index);
        if (button.classList.contains('vote-up')) {
            tipEntries[index].score += 1;
        } else if (button.classList.contains('vote-down')) {
            tipEntries[index].score = Math.max(tipEntries[index].score - 1, 0);
        }
        tipsList.innerHTML = '';
        loadDashboard();
        addVoteHandlers();
    });
};

window.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
    addSearchHandler();
    addUploadHandler();
    addVoteHandlers();
});
