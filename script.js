// =====================================
// 1. Welcome Message
// =====================================

function showMessage() {
    alert("Selamat datang di Indonesia!");
}


// =====================================
// 2. Food Details
// =====================================

const foodDetails = {
    "Sate": {
        description: "Sate adalah makanan tradisional Indonesia yang terdiri dari potongan daging yang ditusuk dan dibakar.",
        ingredients: "Daging ayam atau kambing, bumbu kacang, kecap manis.",
        region: "Jawa"
    },
    "Siomay": {
        description: "Siomay adalah makanan khas Bandung yang disajikan dengan saus kacang.",
        ingredients: "Ikan, tepung, kentang, telur, dan saus kacang.",
        region: "Bandung"
    },
    "Soto Ayam": {
        description: "Soto Ayam adalah sup tradisional Indonesia dengan kuah kuning yang lezat.",
        ingredients: "Ayam, kunyit, bihun, telur, dan sayuran.",
        region: "Jawa"
    },
    "Soto Betawi": {
        description: "Soto Betawi adalah makanan khas Jakarta dengan kuah santan yang gurih.",
        ingredients: "Daging sapi, santan, tomat, dan rempah-rempah.",
        region: "Jakarta"
    },
    "Bubur Ayam": {
        description: "Bubur Ayam adalah bubur nasi yang disajikan dengan suwiran ayam dan pelengkap.",
        ingredients: "Beras, ayam, bawang goreng, dan kerupuk.",
        region: "Indonesia"
    },
    "Nasi Uduk": {
        description: "Nasi Uduk adalah nasi yang dimasak dengan santan dan rempah-rempah.",
        ingredients: "Beras, santan, serai, daun salam, dan lauk pauk.",
        region: "Jakarta"
    },
    "Martabak Manis": {
        description: "Martabak Manis adalah makanan manis berbentuk tebal dengan berbagai pilihan topping.",
        ingredients: "Tepung terigu, telur, gula, susu, dan cokelat.",
        region: "Indonesia"
    },
    "Rawon": {
        description: "Rawon adalah sup daging sapi khas Jawa Timur dengan kuah hitam yang berasal dari kluwek.",
        ingredients: "Daging sapi, kluwek, bawang, dan rempah-rempah.",
        region: "Jawa Timur"
    },
    "Sop Buntut": {
        description: "Sop Buntut adalah sup tradisional Indonesia dengan kuah kaldu gurih.",
        ingredients: "Buntut sapi, wortel, kentang, dan rempah-rempah.",
        region: "Indonesia"
    },
    "Rendang": {
        description: "Rendang adalah makanan tradisional Minangkabau yang dimasak perlahan dengan santan dan rempah-rempah.",
        ingredients: "Daging sapi, santan, cabai, serai, dan rempah-rempah.",
        region: "Sumatera Barat"
    }
};


// =====================================
// 3. Drink Details
// =====================================

const drinkDetails = {
    "Es Teh": {
        description: "Es Teh adalah minuman teh dingin yang populer di Indonesia.",
        ingredients: "Teh, gula, dan es batu.",
        region: "Indonesia"
    },
    "Es Cendol": {
        description: "Es Cendol adalah minuman tradisional dengan cendol hijau dan santan.",
        ingredients: "Cendol, santan, gula merah, dan es batu.",
        region: "Jawa Barat"
    },
    "Es Jeruk": {
        description: "Es Jeruk adalah minuman segar yang dibuat dari perasan buah jeruk.",
        ingredients: "Jeruk, gula, dan es batu.",
        region: "Indonesia"
    },
    "Wedang Jahe": {
        description: "Wedang Jahe adalah minuman tradisional hangat yang terbuat dari jahe.",
        ingredients: "Jahe, gula merah, dan air.",
        region: "Jawa"
    },
    "Jamu": {
        description: "Jamu adalah minuman tradisional Indonesia yang dibuat dari bahan alami.",
        ingredients: "Kunyit, jahe, asam jawa, dan bahan alami lainnya.",
        region: "Indonesia"
    },
    "Es Kelapa Muda": {
        description: "Es Kelapa Muda adalah minuman segar dari air dan daging kelapa muda.",
        ingredients: "Kelapa muda, air kelapa, dan es batu.",
        region: "Indonesia"
    }
};


// =====================================
// 4. Wisata Details
// =====================================

const wisataDetails = {
    "Bali": {
        description: "Bali adalah pulau yang terkenal dengan pantai, budaya, pura, dan pemandangan alam yang indah.",
        region: "Bali"
    },
    "Candi Borobudur": {
        description: "Candi Borobudur adalah candi Buddha bersejarah yang terkenal di dunia.",
        region: "Magelang, Jawa Tengah"
    },
    "Gunung Bromo": {
        description: "Gunung Bromo terkenal dengan pemandangan matahari terbit dan lautan pasir.",
        region: "Jawa Timur"
    },
    "Danau Toba": {
        description: "Danau Toba adalah danau vulkanik yang sangat luas dan memiliki Pulau Samosir.",
        region: "Sumatera Utara"
    },
    "Raja Ampat": {
        description: "Raja Ampat terkenal dengan laut biru, pulau-pulau kecil, dan keindahan bawah laut.",
        region: "Papua Barat Daya"
    },
    "Danau Kelimutu": {
        description: "Danau Kelimutu terkenal dengan tiga danau kawah yang memiliki warna berbeda.",
        region: "Flores, Nusa Tenggara Timur"
    },
    "Pantai Kuta": {
        description: "Pantai Kuta terkenal dengan pasir putih dan pemandangan matahari terbenam.",
        region: "Bali"
    },
    "Gunung Rinjani": {
        description: "Gunung Rinjani terkenal dengan pemandangan alam dan Danau Segara Anak.",
        region: "Lombok, Nusa Tenggara Barat"
    },
    "Danau Beratan": {
        description: "Danau Beratan terkenal dengan pemandangan dan Pura Ulun Danu yang indah.",
        region: "Bedugul, Bali"
    },
    "Taman Nasional Komodo": {
        description: "Taman Nasional Komodo terkenal sebagai habitat asli komodo dan memiliki panorama alam yang menakjubkan.",
        region: "Nusa Tenggara Timur"
    }
};


// =====================================
// 5. Budaya Details
// =====================================

const budayaDetails = {
    "Batik": {
        description: "Batik adalah kain tradisional Indonesia yang memiliki motif indah dan dibuat dengan teknik pewarnaan khusus.",
        location: "Yogyakarta dan Pekalongan"
    },
    "Wayang Kulit": {
        description: "Wayang Kulit adalah seni pertunjukan tradisional menggunakan boneka kulit yang dimainkan di balik layar.",
        location: "Jawa"
    },
    "Tari Tradisional": {
        description: "Tari tradisional merupakan kesenian daerah yang menggambarkan sejarah, budaya, dan kehidupan masyarakat.",
        location: "Berbagai daerah di Indonesia"
    },
    "Gamelan": {
        description: "Gamelan adalah alat musik tradisional yang terdiri dari gong, kendang, dan berbagai alat musik lainnya.",
        location: "Jawa dan Bali"
    },
    "Rumah Adat": {
        description: "Rumah adat adalah bangunan tradisional yang memiliki bentuk dan ciri khas dari setiap daerah.",
        location: "Berbagai daerah di Indonesia"
    },
    "Festival Budaya": {
        description: "Festival budaya merupakan acara yang menampilkan kesenian, pakaian adat, tarian, dan tradisi masyarakat.",
        location: "Berbagai daerah di Indonesia"
    },
    "Seni Ukir": {
        description: "Seni ukir adalah karya seni menghias kayu atau bahan lainnya dengan berbagai pola dan bentuk.",
        location: "Jepara dan Bali"
    },
    "Upacara Adat": {
        description: "Upacara adat merupakan tradisi masyarakat yang dilakukan untuk menjaga warisan budaya dan nilai leluhur.",
        location: "Berbagai daerah di Indonesia"
    },
    "Pakaian Adat": {
        description: "Pakaian adat adalah pakaian tradisional yang menunjukkan identitas dan budaya setiap daerah.",
        location: "Berbagai daerah di Indonesia"
    },
    "Angklung": {
        description: "Angklung adalah alat musik tradisional dari bambu yang dimainkan dengan cara digoyangkan.",
        location: "Jawa Barat"
    }
};


// =====================================
// 6. General Details Modal
// =====================================

const detailsModal = document.createElement("div");
detailsModal.className = "food-modal";

detailsModal.innerHTML = `
    <div class="modal-content">

        <button class="modal-close" aria-label="Close">&times;</button>

        <img id="details-image" src="" alt="Indonesia">

        <div class="modal-info">
            <h2 id="details-title"></h2>

            <p id="details-description"></p>

            <p id="details-ingredients-row">
                <strong>Bahan-bahan:</strong>
                <span id="details-ingredients"></span>
            </p>

            <p>
                <strong id="details-location-label">Lokasi:</strong>
                <span id="details-location"></span>
            </p>
        </div>

    </div>
`;

document.body.appendChild(detailsModal);


// Open and fill modal

function openDetails(title, image, details, type) {

    document.getElementById("details-title").textContent = title;

    document.getElementById("details-image").src = image;

    document.getElementById("details-description").textContent =
        details.description;

    const ingredientsRow =
        document.getElementById("details-ingredients-row");

    const ingredients =
        document.getElementById("details-ingredients");

    const locationLabel =
        document.getElementById("details-location-label");

    const location =
        document.getElementById("details-location");

    if (type === "food" || type === "drink") {

        ingredientsRow.style.display = "block";
        ingredients.textContent = details.ingredients;

        locationLabel.textContent = "Daerah asal:";
        location.textContent = details.region;

    } else if (type === "wisata") {

        ingredientsRow.style.display = "none";

        locationLabel.textContent = "Lokasi:";
        location.textContent = details.region;

    } else if (type === "budaya") {

        ingredientsRow.style.display = "none";

        locationLabel.textContent = "Lokasi:";
        location.textContent = details.location;

    }

    detailsModal.classList.add("active");
}


// =====================================
// 7. Connect Cards to Details
// =====================================

function connectCards(selector, detailsData, type) {

    document.querySelectorAll(selector).forEach(card => {

        card.addEventListener("click", () => {

            const title =
                card.querySelector("h3").textContent.trim();

            const image =
                card.querySelector("img").src;

            const details = detailsData[title];

            if (!details) {
                console.log("Details not found:", title);
                return;
            }

            openDetails(title, image, details, type);

        });

    });

}

connectCards(".food-card", foodDetails, "food");

connectCards(".drink-card", drinkDetails, "drink");

connectCards(".wisata-card", wisataDetails, "wisata");

connectCards(".budaya-card", budayaDetails, "budaya");


// =====================================
// 8. Close Modal
// =====================================

function closeDetails() {
    detailsModal.classList.remove("active");
}

detailsModal.querySelector(".modal-close")
    .addEventListener("click", closeDetails);

detailsModal.addEventListener("click", event => {

    if (event.target === detailsModal) {
        closeDetails();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeDetails();
    }

});


// =====================================
// 9. Search Engine
// =====================================

const searchInput = document.getElementById("siteSearch");

const searchButton = document.getElementById("searchButton");

const searchMessage = document.getElementById("searchMessage");

const allCards = document.querySelectorAll(
    ".food-card, .drink-card, .wisata-card, .budaya-card"
);


// Search function

function searchIndonesia() {

    if (!searchInput || !searchMessage) {
        return;
    }

    const query = searchInput.value.trim().toLowerCase();

    let results = 0;

    let firstMatch = null;

    // Empty search: show everything

    if (query === "") {

        allCards.forEach(card => {
            card.style.display = "";
        });

        searchMessage.textContent = "";

        return;
    }

    // Search in all four sections

    allCards.forEach(card => {

        const title =
            card.querySelector("h3")?.textContent || "";

        const imageAlt =
            card.querySelector("img")?.alt || "";

        const searchableText =
            (title + " " + imageAlt).toLowerCase();

        const matched = searchableText.includes(query);

        card.style.display = matched ? "" : "none";

        if (matched) {

            results++;

            if (!firstMatch) {
                firstMatch = card;
            }

        }

    });


    // Show search result message

    if (results > 0) {

        searchMessage.textContent =
            "Ditemukan " + results + " hasil pencarian.";

        // Move to first result

        firstMatch.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        searchMessage.textContent =
            "Maaf, tidak ada hasil yang ditemukan.";

    }

}


// Search button

if (searchButton) {

    searchButton.addEventListener("click", searchIndonesia);

}


// Search using Enter key

if (searchInput) {

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchIndonesia();
        }

    });


    // Restore cards when search is cleared

    searchInput.addEventListener("input", () => {

        if (searchInput.value.trim() === "") {
            searchIndonesia();
        }

    });

}