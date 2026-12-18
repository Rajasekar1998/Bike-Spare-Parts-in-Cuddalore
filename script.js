// =============================================
// SPARE KING - COMPLETE INDIA PETROL BIKE CATALOGUE
// EV-only brands and electric models are excluded.
// =============================================

const spareKingBrandModels = {
    "Aprilia": ["RS 457", "RS 660", "Tuono 457", "SR 160", "SXR 160"],
    "Bajaj": ["Discover 100", "Discover 125", "Pulsar 125", "Pulsar 150", "Pulsar N150", "Pulsar N160", "Pulsar NS200", "Pulsar RS200", "Dominar 250", "Dominar 400", "Platina 100", "Platina 110", "CT 110X", "Freedom 125"],
    "BMW Motorrad": ["G 310 R", "G 310 GS", "F 900 GS", "R 1300 GS", "S 1000 RR"],
    "Ducati": ["Monster", "Panigale V2", "Panigale V4", "Scrambler Icon", "Multistrada V4", "Streetfighter V4"],
    "Harley-Davidson": ["X 440", "Nightster", "Sportster S", "Fat Boy", "Heritage Classic"],
    "Hero": ["Splendor Plus", "Splendor Plus XTEC", "HF Deluxe", "Passion Plus", "Glamour", "Super Splendor XTEC", "Xtreme 125R", "Xtreme 160R 4V", "Karizma XMR", "Xpulse 200 4V", "Xpulse 210", "Destini 125", "Xoom 110", "Xoom 125", "Pleasure Plus"],
    "Honda": ["Activa 6G", "Activa 125", "Dio", "Dio 125", "Shine 100", "Shine 125", "SP 125", "Unicorn", "Hornet 2.0", "NX200", "CB350", "CB350 H'ness", "CB350RS", "CBR650R", "Gold Wing"],
    "Jawa": ["42", "42 FJ", "350", "Perak", "Bobber"],
    "Kawasaki": ["Ninja 300", "Ninja 500", "Ninja 650", "Ninja ZX-6R", "Ninja ZX-10R", "Z650", "Z900", "Versys 650", "Vulcan S"],
    "KTM": ["Duke 125", "Duke 200", "Duke 250", "Duke 390", "RC 200", "RC 390", "Adventure 250", "Adventure 390"],
    "Piaggio": ["Aprilia SR 125", "Aprilia SR 160", "Vespa VXL 125"],
    "Royal Enfield": ["Hunter 350", "Classic 350", "Bullet 350", "Meteor 350", "Goan Classic 350", "Scram 440", "Himalayan 450", "Guerrilla 450", "Interceptor 650", "Continental GT 650", "Super Meteor 650", "Shotgun 650", "Bear 650", "Classic 650"],
    "Suzuki": ["Access 125", "Burgman Street", "Avenis 125", "Gixxer 150", "Gixxer SF", "V-Strom SX", "Hayabusa"],
    "Triumph": ["Speed 400", "Scrambler 400 X", "Scrambler 400 XC", "Speed T4", "Trident 660", "Tiger Sport 660", "Bonneville T120"],
    "TVS": ["XL 100", "Sport", "Radeon", "Star City Plus", "Raider 125", "Apache RTR 160", "Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200 4V", "Apache RR 310", "Ronin", "Jupiter 110", "Jupiter 125", "NTorq 125"],
    "Vespa": ["VXL 125", "SXL 125", "ZX 125", "Tech 125"],
    "Yamaha": ["FZ-S FI", "FZ-X", "R15 V3", "R15 V4", "MT-15 V2", "R3", "Aerox 155", "Ray ZR 125", "Fascino 125"],
};

const quoteOnlyParts = Object.fromEntries([
    ["Engine Oil", 0], ["Oil Filter", 0], ["Air Filter", 0],
    ["Piston Kit", 0], ["Engine Assembly", 0], ["Spark Plug", 0],
    ["Brake Shoe", 0], ["Front Brake Pad", 0], ["Rear Brake Pad", 0],
    ["Brake Disc", 0], ["Clutch Cable", 0], ["Clutch Plate Set", 0],
    ["Chain Sprocket Kit", 0], ["Drive Belt", 0], ["Roller Set", 0],
    ["Indicator", 0], ["Headlight Bulb", 0], ["Horn", 0],
    ["Battery", 0], ["Wiring Harness", 0], ["Starter Motor", 0],
    ["Ignition Coil", 0], ["Seat", 0], ["Seat Cover", 0],
    ["Fuel Tank", 0], ["Side Panel", 0], ["Front Mudguard", 0],
    ["Rear Mudguard", 0], ["Headlight Assembly", 0], ["Tail Light", 0],
    ["Footrest", 0], ["Front Fork", 0], ["Rear Shock Absorber", 0],
    ["Wheel Rim", 0], ["Front Tyre", 0], ["Rear Tyre", 0],
    ["Tube", 0], ["Wheel Bearing", 0], ["Side Mirror", 0],
    ["Lever Set", 0], ["Handle Grip", 0]
]);

const partGroups = {
    "Engine Parts": ["Engine Oil", "Oil Filter", "Air Filter", "Piston Kit", "Engine Assembly", "Spark Plug"],
    "Brake Parts": ["Brake Shoe", "Front Brake Pad", "Rear Brake Pad", "Brake Disc"],
    "Clutch & Drive": ["Clutch Cable", "Clutch Plate Set", "Chain Sprocket Kit", "Drive Belt", "Roller Set"],
    "Electrical Parts": ["Indicator", "Headlight Bulb", "Horn", "Battery", "Wiring Harness", "Starter Motor", "Ignition Coil"],
    "Seat & Body Parts": ["Seat", "Seat Cover", "Fuel Tank", "Side Panel", "Front Mudguard", "Rear Mudguard", "Headlight Assembly", "Tail Light", "Footrest"],
    "Suspension & Wheels": ["Front Fork", "Rear Shock Absorber", "Wheel Rim", "Front Tyre", "Rear Tyre", "Tube", "Wheel Bearing"],
    "Accessories": ["Side Mirror", "Lever Set", "Handle Grip"]
};

// Create bike catalogue.
const bikeCatalog = {};

Object.entries(spareKingBrandModels).forEach(([brand, models]) => {
    bikeCatalog[brand] = { "Catalogue": {} };

    models.forEach(model => {
        bikeCatalog[brand]["Catalogue"][model] = { ...quoteOnlyParts };
    });
});

// =============================================
// STORAGE AND COMMON FUNCTIONS
// =============================================

const SK = {
    brand: "spareKing_brand",
    type: "spareKing_bikeType",
    model: "spareKing_model",
    variant: "spareKing_variant",
    group: "spareKing_catalogGroup",
    catalogueVariant: "spareKing_catalogVariant",
    cart: "spareKing_cart"
};

function skGet(key) {
    return localStorage.getItem(key) || "";
}

function skSet(key, value) {
    localStorage.setItem(key, value);
}

function skJSON(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function skSaveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function skEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function skGo(page) {
    window.location.href = page;
}

function skBikeData(brand = skGet(SK.brand)) {
    return bikeCatalog[brand] || {};
}

function skParseModel(name) {
    const match = name.match(/^(.+?)\s+(V\d+)$/i);

    if (match) {
        return {
            model: match[1].trim(),
            variant: match[2].toUpperCase()
        };
    }

    return {
        model: name,
        variant: "Standard"
    };
}

function skClassifyBike(brand, group, model) {
    const name = `${brand} ${group} ${model}`.toLowerCase();

    if (/access|burgman|avenis|activa|jupiter|dio|ntorq|fascino|aerox|vespa|scooter|sr 125|sr 160/.test(name)) return "Scooter";
    if (/motocross|dirt bike|enduro|crf|klx|kx\d|yz\d|wr\d|off.?road/.test(name)) return "Cross / Off-road";
    if (/himalayan|xpulse|adventure|versys|v-strom|scram|tiger|multistrada|tuareg/.test(name)) return "Adventure / Touring";
    if (/hunter|classic|bullet|meteor|interceptor|continental gt|super meteor|shotgun|bobber|cruiser|vulcan|fat boy|chief|scout|gold star|imperiale|sportster/.test(name)) return "Cruiser";
    if (/r15|r3|r7|ninja|panigale|s1000rr|zx-|cbr|rr 310|rc \d|gsx-r|hayabusa|daytona|rs 457|rs 660/.test(name)) return "Sports / SuperSport";
    if (/mt-?\d|fz|gixxer|duke|z125|z250|z400|z650|z900|pulsar|apache|hornet|trident|speed 400|brutale|svartpilen|vitpilen|cb300r|ronin/.test(name)) return "Naked / Street";
    if (/bmw|ducati|harley|indian motorcycle|kawasaki|mv agusta|norton|moto guzzi|moto morini|benelli|qj motor|zontes|triumph/.test(brand.toLowerCase())) return "Premium / Superbike";

    return "Family / Commuter";
}

function skGetModelEntries(brand, type) {
    const result = [];

    Object.entries(skBikeData(brand)).forEach(([group, models]) => {
        Object.keys(models).forEach(catalogueName => {
            if (skClassifyBike(brand, group, catalogueName) !== type) return;

            const parsed = skParseModel(catalogueName);

            result.push({
                group,
                catalogueName,
                model: parsed.model,
                variant: parsed.variant
            });
        });
    });

    return result;
}

// =============================================
// PAGE 1: CHOOSE BRAND
// Search shows only matching brand names.
// =============================================


function initBrandPage() {
    const grid = document.getElementById("brandGrid");
    if (!grid) return;

    const search = document.getElementById("brandSearch");

    function renderBrands(query = "") {
        const normalizedQuery = query.trim().toLowerCase();

        const buttons = grid.querySelectorAll(".choice-card");

        buttons.forEach(button => {
            const brand = button.dataset.brand || "";

            button.style.display = brand.toLowerCase().includes(normalizedQuery)
                ? ""
                : "none";
        });

        const visibleBrands = [...buttons].filter(
            button => button.style.display !== "none"
        );

        let emptyMessage = grid.querySelector(".empty-result");

        if (visibleBrands.length === 0) {
            if (!emptyMessage) {
                emptyMessage = document.createElement("p");
                emptyMessage.className = "empty-result";
                emptyMessage.textContent = "No matching brand found.";
                grid.appendChild(emptyMessage);
            }
        } else if (emptyMessage) {
            emptyMessage.remove();
        }
    }

    if (search) {
        search.addEventListener("input", () => {
            renderBrands(search.value);
        });
    }

    grid.addEventListener("click", event => {
        const button = event.target.closest("[data-brand]");
        if (!button) return;

        const selectedBrand = button.dataset.brand;

        if (!bikeCatalog[selectedBrand]) return;

        skSet(SK.brand, selectedBrand);

        localStorage.removeItem(SK.type);
        localStorage.removeItem(SK.model);
        localStorage.removeItem(SK.variant);
        localStorage.removeItem(SK.group);
        localStorage.removeItem(SK.catalogueVariant);

        skGo("bike-type.html");
    });
}


// =============================================
// PAGE 2: CHOOSE BIKE TYPE
// =============================================



function initBikeTypePage() {
    const grid = document.getElementById("typeGrid");
    if (!grid) return;

    const brand = skGet(SK.brand);

    if (!brand || !bikeCatalog[brand]) {
        skGo("choose-bike.html");
        return;
    }

    const heading = document.getElementById("typeHeading");
    const summary = document.getElementById("typeSummary");

    if (heading) heading.textContent = `${brand} — Choose Bike Type`;
    if (summary) summary.textContent = `Selected brand: ${brand}`;

    const types = [
        "Naked / Street",
        "Sports / SuperSport",
        "Cross / Off-road",
        "Adventure / Touring",
        "Cruiser",
        "Family / Commuter",
        "Scooter",
        "Premium / Superbike"
    ];

   const typeImages = {
    "Naked / Street": "images/types/naked.webp",
    "Sports / SuperSport": "images/types/sports.webp",
    "Cross / Off-road": "images/types/offroad.webp",
    "Adventure / Touring": "images/types/adventure.webp",
    "Cruiser": "images/types/cruiser.webp",
    "Family / Commuter": "images/types/commuter.webp",
    "Scooter": "images/types/scooter.webp",
    "Premium / Superbike": "images/types/superbike.webp"
};

    const availableTypes = types.filter(type =>
        skGetModelEntries(brand, type).length > 0
    );

    grid.innerHTML = availableTypes.map(type => `
        <button type="button"
            class="choice-card"
            data-select-type="${skEscape(type)}">

            <img
                src="${typeImages[type]}"
                alt="${skEscape(type)}"
                loading="lazy"
                onerror="this.style.display='none'">

            <strong>${skEscape(type)}</strong>
        </button>
    `).join("");

    if (!availableTypes.length) {
        grid.innerHTML = '<p class="empty-result">No bike types found for this brand.</p>';
    }

    grid.addEventListener("click", event => {
        const button = event.target.closest("[data-select-type]");
        if (!button) return;

        skSet(SK.type, button.dataset.selectType);

        localStorage.removeItem(SK.model);
        localStorage.removeItem(SK.variant);
        localStorage.removeItem(SK.group);
        localStorage.removeItem(SK.catalogueVariant);

        skGo("bike-model.html");
    });
}


// =============================================
// PAGE 3: CHOOSE MODEL
// =============================================


function initBikeModelPage() {
    const grid = document.getElementById("modelGrid");
    if (!grid) return;

    const brand = skGet(SK.brand);
    const type = skGet(SK.type);

    if (!brand || !type) {
        skGo("choose-bike.html");
        return;
    }

    const heading = document.getElementById("modelHeading");
    const summary = document.getElementById("modelSummary");

    if (heading) heading.textContent = `${brand} — Choose Model`;
    if (summary) summary.textContent = `${brand} · ${type}`;

    const entries = skGetModelEntries(brand, type);
    const uniqueModels = [...new Set(entries.map(item => item.model))];

    function getModelImage(model) {
        const safeBrand = brand.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        const safeModel = model.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        return `images/models/${safeBrand}/${safeModel}.webp`;
    }

    grid.innerHTML = uniqueModels.map(model => {
        const fuel = brand === "Bajaj" && /Freedom 125/i.test(model)
            ? "Petrol + CNG (Bi-fuel)"
            : "Petrol";

        return `
            <button type="button" class="choice-card"
                data-select-model="${skEscape(model)}">

                <img
                    src="${getModelImage(model)}"
                    alt="${skEscape(model)}"
                    loading="lazy"
                    onerror="this.style.display='none'">

                <strong>${skEscape(model)}</strong>
                <small>${skEscape(brand)} · ${skEscape(type)} · ${fuel}</small>
            </button>
        `;
    }).join("");

    if (!uniqueModels.length) {
        grid.innerHTML = '<p class="empty-result">No models found.</p>';
    }

    grid.addEventListener("click", event => {
        const button = event.target.closest("[data-select-model]");
        if (!button) return;

        skSet(SK.model, button.dataset.selectModel);

        localStorage.removeItem(SK.variant);
        localStorage.removeItem(SK.group);
        localStorage.removeItem(SK.catalogueVariant);

        skGo("bike-variant.html");
    });
}


// =============================================
// PAGE 4: CHOOSE VARIANT
// =============================================

function initBikeVariantPage() {
    const list = document.getElementById("variantList");
    if (!list) return;

    const brand = skGet(SK.brand);
    const type = skGet(SK.type);
    const model = skGet(SK.model);

    if (!brand || !type || !model) {
        skGo("choose-bike.html");
        return;
    }

    const summary = document.getElementById("variantSummary");

    if (summary) {
        summary.textContent = `${brand} · ${type} · ${model}`;
    }

    const entries = skGetModelEntries(brand, type)
        .filter(item => item.model === model);

    list.innerHTML = entries.map((item, index) => `
        <button type="button" class="choice-card"
            data-variant-index="${index}">
            <strong>${skEscape(item.variant)}</strong>
            <small>${skEscape(item.catalogueName)}</small>
        </button>
    `).join("");

    if (!entries.length) {
        list.innerHTML = '<p class="empty-result">No variants found. Please select the model again.</p>';
        return;
    }

    list.addEventListener("click", event => {
        const button = event.target.closest("[data-variant-index]");
        if (!button) return;

        const item = entries[Number(button.dataset.variantIndex)];
        if (!item) return;

        skSet(SK.variant, item.variant);
        skSet(SK.group, item.group);
        skSet(SK.catalogueVariant, item.catalogueName);

        skGo("spare-parts.html");
    });
}

// =============================================
// CART STORAGE
// =============================================

let skCart = skJSON(SK.cart, []);

if (!Array.isArray(skCart)) skCart = [];

skCart = skCart.map(item => ({
    ...item,
    part: item.part || item.name || "",
    partNumber: item.partNumber || item.partNo || "",
    quantity: Math.max(1, Number(item.quantity) || 1),
    unitPrice: Number(item.unitPrice ?? item.price ?? 0)
})).filter(item => item.part);

function skSaveCart() {
    skSaveJSON(SK.cart, skCart);
}

function skBikeSummary() {
    return [
        skGet(SK.brand),
        skGet(SK.model),
        skGet(SK.variant)
    ].filter(Boolean).join(" · ");
}

// =============================================
// PART CATEGORY MAPPING
// =============================================

const skCategoryMap = {
    "Engine Parts": ["Engine Parts"],
    "Brake Parts": ["Brake Parts"],
    "Clutch & Drive": ["Clutch & Drive"],
    "Electrical": ["Electrical Parts", "Electrical"],
    "Body & Controls": ["Seat & Body Parts", "Accessories", "Body & Controls"],
    "Other Parts": ["Suspension & Wheels", "Other Parts"]
};

function skPartsForCategory(category) {
    const names = new Set();

    (skCategoryMap[category] || []).forEach(groupName => {
        (partGroups[groupName] || []).forEach(part => names.add(part));
    });

    return [...names];
}

function skCurrentCatalogueParts() {
    const brand = skGet(SK.brand);
    const group = skGet(SK.group);
    const catalogueVariant = skGet(SK.catalogueVariant);

    if (!brand || !group || !catalogueVariant) return {};

    return bikeCatalog[brand]?.[group]?.[catalogueVariant] || {};
}

// =============================================
// PART DESCRIPTION HELPER
// =============================================

function skGetPartDescription(part) {
    for (const [group, parts] of Object.entries(partGroups)) {
        if (parts.includes(part)) {
            return group;
        }
    }

    return "Other Parts";
}

// =============================================
// SPARE PARTS PAGE
// =============================================

function initSparePartsPage() {
    const categories = document.getElementById("partsCategories");
    const results = document.getElementById("partsResult");

    if (!categories || !results) return;

    const summary = document.getElementById("partsBikeSummary");
    const addButton = document.getElementById("addSelectedParts");
    const cartList = document.querySelector("[data-cart-list]");
    const cartCount = document.querySelector("[data-cart-count]");
    const continueButton = document.getElementById("continueToEnquiry");

    if (!skGet(SK.brand) || !skGet(SK.model)) {
        if (summary) {
            summary.textContent = "No bike selected. Please choose your bike first.";
        }
    } else if (summary) {
        summary.textContent = skBikeSummary();
    }

    const selectedCategories = new Set();
    const selectedForAdd = new Map();

    let engineType = "";
    let searchQuery = "";

    // Half Engine / Full Engine parts
    const engineParts = {
        "Half Engine": [
            "Engine Oil",
            "Oil Filter",
            "Air Filter",
            "Piston Kit",
            "Spark Plug"
        ],
        "Full Engine": [
            "Engine Oil",
            "Oil Filter",
            "Air Filter",
            "Piston Kit",
            "Engine Assembly",
            "Spark Plug"
        ]
    };

    function getAvailableParts() {
        const allowedParts = new Set();

        selectedCategories.forEach(category => {
            if (category === "Engine Parts") {
                if (engineType && engineParts[engineType]) {
                    engineParts[engineType].forEach(part => {
                        allowedParts.add(part);
                    });
                }
            } else {
                skPartsForCategory(category).forEach(part => {
                    allowedParts.add(part);
                });
            }
        });

        return [...allowedParts];
    }

    function renderCategoryState() {
        categories.querySelectorAll("[data-part-category]").forEach(button => {
            const active = selectedCategories.has(button.dataset.partCategory);

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    function renderPartResults() {
        let html = `
            <div class="parts-search-area">
                <input
                    type="search"
                    id="partsSearchInput"
                    placeholder="Search spare parts..."
                    aria-label="Search spare parts"
                    value="${skEscape(searchQuery)}">
            </div>
        `;

        if (!selectedCategories.size) {
            html += `
                <div class="empty-result">
                    Select one or more categories above.
                    Your selected categories will appear here.
                </div>
            `;

            results.innerHTML = html;
            return;
        }

        // Engine type selection
        if (selectedCategories.has("Engine Parts")) {
            html += `
                <div class="engine-type-selector">
                    <h3>Select Engine Type</h3>

                    <div class="engine-type-options">
                        <button type="button"
                            class="engine-type-btn ${engineType === "Half Engine" ? "active" : ""}"
                            data-engine-type="Half Engine">
                            Half Engine
                        </button>

                        <button type="button"
                            class="engine-type-btn ${engineType === "Full Engine" ? "active" : ""}"
                            data-engine-type="Full Engine">
                            Full Engine
                        </button>
                    </div>
                </div>
            `;

            if (!engineType) {
                html += `
                    <div class="empty-result">
                        Please select Half Engine or Full Engine.
                    </div>
                `;

                results.innerHTML = html;
                return;
            }
        }

        const parts = getAvailableParts();

        const filteredParts = parts.filter(part =>
            part.toLowerCase().includes(searchQuery.trim().toLowerCase())
        );

        if (!filteredParts.length) {
            html += `
                <div class="empty-result">
                    No matching spare parts found.
                </div>
            `;

            results.innerHTML = html;
            return;
        }

        html += `
            <div class="parts-selection-grid">
                ${filteredParts.map(part => `
                    <label class="part-check-row">
                        <span class="part-check-info">
                            <input
                                type="checkbox"
                                data-select-part="${skEscape(part)}"
                                ${selectedForAdd.has(part) ? "checked" : ""}>

                            <strong>${skEscape(part)}</strong>
                        </span>

                        <span class="part-price">Price on Request</span>

                        <input
                            type="number"
                            min="1"
                            value="${selectedForAdd.get(part) || 1}"
                            class="part-quantity"
                            data-part-quantity="${skEscape(part)}"
                            aria-label="${skEscape(part)} quantity">
                    </label>
                `).join("")}
            </div>
        `;

        results.innerHTML = html;
    }

    // Category selection
    categories.addEventListener("click", event => {
        const button = event.target.closest("[data-part-category]");
        if (!button) return;

        const category = button.dataset.partCategory;

        if (selectedCategories.has(category)) {
            selectedCategories.delete(category);

            // Remove selections belonging to the closed category.
            const categoryParts = category === "Engine Parts"
                ? Object.values(engineParts).flat()
                : skPartsForCategory(category);

            categoryParts.forEach(part => {
                selectedForAdd.delete(part);
            });

            if (category === "Engine Parts") {
                engineType = "";
            }
        } else {
            selectedCategories.add(category);
        }

        renderCategoryState();
        renderPartResults();
    });

    // Half Engine / Full Engine selection
    results.addEventListener("click", event => {
        const engineButton = event.target.closest("[data-engine-type]");
        if (!engineButton) return;

        engineType = engineButton.dataset.engineType;

        // Half Engine does not include Engine Assembly in this catalogue.
        if (engineType === "Half Engine") {
            selectedForAdd.delete("Engine Assembly");
        }

        renderPartResults();
    });

    // Search input
    results.addEventListener("input", event => {
        if (event.target.id === "partsSearchInput") {
            searchQuery = event.target.value;

            const cursorPosition = event.target.selectionStart;

            renderPartResults();

            const newSearch = results.querySelector("#partsSearchInput");

            if (newSearch) {
                newSearch.focus();
                newSearch.setSelectionRange(cursorPosition, cursorPosition);
            }

            return;
        }

        // Update selected part quantity
        const quantityInput = event.target.closest("[data-part-quantity]");

        if (quantityInput) {
            const part = quantityInput.dataset.partQuantity;
            const quantity = Math.max(1, Number(quantityInput.value) || 1);

            if (selectedForAdd.has(part)) {
                selectedForAdd.set(part, quantity);
            }
        }
    });

    // Checkbox and quantity changes
    results.addEventListener("change", event => {
        const checkbox = event.target.closest("[data-select-part]");

        if (checkbox) {
            const part = checkbox.dataset.selectPart;
            const quantityInput = [...results.querySelectorAll("[data-part-quantity]")]
                .find(input => input.dataset.partQuantity === part);

            if (checkbox.checked) {
                selectedForAdd.set(
                    part,
                    Math.max(1, Number(quantityInput?.value) || 1)
                );
            } else {
                selectedForAdd.delete(part);
            }
        }

        const quantityInput = event.target.closest("[data-part-quantity]");

        if (quantityInput) {
            const part = quantityInput.dataset.partQuantity;
            const quantity = Math.max(1, Number(quantityInput.value) || 1);

            quantityInput.value = quantity;

            if (selectedForAdd.has(part)) {
                selectedForAdd.set(part, quantity);
            }
        }
    });

    // =============================================
    // SELECTED SPARE PARTS TABLE
    // BOTTOM YOUR PARTS LIST
    // =============================================

    function renderCart() {
        if (cartCount) {
            const quantity = skCart.reduce(
                (sum, item) => sum + item.quantity,
                0
            );

            cartCount.textContent = `${skCart.length} PARTS · ${quantity} QTY`;
        }

        if (!cartList) return;

        if (!skCart.length) {
            cartList.innerHTML = '<p class="empty-cart">Your list is empty.</p>';
            return;
        }

        cartList.innerHTML = `
            <div class="parts-list-table-wrap">
                <table class="parts-list-table">
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Brand</th>
                            <th>Bike Model</th>
                            <th>Description</th>
                            <th>Part Number</th>
                            <th>Rate</th>
                            <th>Quantity</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${skCart.map((item, index) => `
                            <tr>
                                <td class="parts-serial">${index + 1}</td>

                                <td class="parts-brand">
                                    ${skEscape(item.brand || "-")}
                                </td>

                                <td>
                                    ${skEscape(item.model || "-")}
                                </td>

                                <td class="parts-description">
                                    <strong>${skEscape(skGetPartDescription(item.part))}</strong>
                                    <small>${skEscape(item.part)}</small>
                                </td>

                                <td class="parts-number">
                                    ${skEscape(item.partNumber || "Not Provided")}
                                </td>

                                <td class="parts-rate">
                                    ${Number(item.unitPrice) > 0
                                        ? "₹" + Number(item.unitPrice).toFixed(2)
                                        : "On Request"}
                                </td>

                                <td class="parts-qty-cell">
                                    <input type="number"
                                        min="1"
                                        value="${item.quantity}"
                                        data-cart-qty="${index}"
                                        class="parts-qty-input"
                                        aria-label="Quantity">
                                </td>

                                <td class="parts-action-cell">
                                    <button type="button"
                                        class="parts-remove-btn"
                                        data-remove-cart="${index}">
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
    }

    // =============================================
    // ADD SELECTED PARTS TO CART
    // =============================================

    if (addButton) {
        addButton.addEventListener("click", () => {
            if (!selectedForAdd.size) {
                alert("Please select at least one spare part.");
                return;
            }

            const brand = skGet(SK.brand);
            const type = skGet(SK.type);
            const model = skGet(SK.model);
            const variant = skGet(SK.variant);

            selectedForAdd.forEach((quantity, part) => {
                const existing = skCart.find(item =>
                    item.brand === brand &&
                    item.model === model &&
                    item.variant === variant &&
                    item.part === part
                );

                if (existing) {
                    existing.quantity += quantity;
                } else {
                    skCart.push({
                        brand,
                        type,
                        model,
                        variant,
                        part,
                        partNumber: "",
                        quantity,
                        unitPrice: 0
                    });
                }
            });

            skSaveCart();
            selectedForAdd.clear();

            renderPartResults();
            renderCart();

            // NEW: Automatically scroll to YOUR PARTS LIST.
            if (cartList) {
                cartList.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }

    // =============================================
    // REMOVE PART AND UPDATE QUANTITY
    // =============================================

    if (cartList) {
        cartList.addEventListener("click", event => {
            const button = event.target.closest("[data-remove-cart]");
            if (!button) return;

            skCart.splice(Number(button.dataset.removeCart), 1);

            skSaveCart();
            renderCart();
        });

        cartList.addEventListener("change", event => {
            const input = event.target.closest("[data-cart-qty]");
            if (!input) return;

            const item = skCart[Number(input.dataset.cartQty)];
            if (!item) return;

            item.quantity = Math.max(1, Number(input.value) || 1);

            skSaveCart();
            renderCart();
        });
    }

    // Continue to enquiry
    if (continueButton) {
        continueButton.addEventListener("click", () => {
            if (!skCart.length) {
                alert("Please add spare parts to your list first.");
                return;
            }

            skGo("enquiry.html");
        });
    }

    renderCategoryState();
    renderPartResults();
    renderCart();
}

// =============================================
// CLEAR CUSTOMER AND BIKE DATA AFTER ENQUIRY
// =============================================

function skClearEnquiryData() {
    // Clear selected bike information.
    localStorage.removeItem(SK.brand);
    localStorage.removeItem(SK.type);
    localStorage.removeItem(SK.model);
    localStorage.removeItem(SK.variant);
    localStorage.removeItem(SK.group);
    localStorage.removeItem(SK.catalogueVariant);

    // Clear saved cart.
    localStorage.removeItem(SK.cart);

    // Clear in-memory cart.
    skCart = [];

    // Clear customer details.
    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const noteInput = document.getElementById("enquiryNote");

    if (nameInput) nameInput.value = "";
    if (phoneInput) phoneInput.value = "";
    if (noteInput) noteInput.value = "";

    // Update enquiry page display.
    const bikeSummary = document.getElementById("enquiryBikeSummary");
    const cartList = document.getElementById("enquiryCartList");

    if (bikeSummary) {
        bikeSummary.textContent = "No bike selected yet.";
    }

    if (cartList) {
        cartList.innerHTML = '<p class="empty-cart">No spare parts selected yet.</p>';
    }
}

// =============================================
// ENQUIRY PAGE
// =============================================

function initEnquiryPage() {
    const button = document.getElementById("prepareEnquiry");
    if (!button) return;

    const bikeSummary = document.getElementById("enquiryBikeSummary");
    const cartList = document.getElementById("enquiryCartList");
    const status = document.getElementById("enquiryStatus");

    if (bikeSummary) {
        bikeSummary.textContent = skBikeSummary() || "No bike selected yet.";
    }

    // =============================================
    // ENQUIRY PARTS TABLE
    // =============================================

    if (cartList) {
        if (!skCart.length) {
            cartList.innerHTML = '<p class="empty-cart">No spare parts selected yet.</p>';
        } else {
            cartList.innerHTML = `
                <div class="parts-list-table-wrap">
                    <table class="parts-list-table">
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Brand</th>
                                <th>Bike Type / Bike Name</th>
                                <th>Variant</th>
                                <th>Part Name / Description</th>
                                <th>Rate</th>
                                <th>Quantity</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${skCart.map((item, index) => `
                                <tr>
                                    <td class="parts-serial">
                                        ${index + 1}
                                    </td>

                                    <td class="parts-brand">
                                        ${skEscape(item.brand || "-")}
                                    </td>

                                    <td>
                                        ${skEscape(item.type || skGet(SK.type) || "-")}
                                        /
                                        ${skEscape(item.model || "-")}
                                    </td>

                                    <td>
                                        ${skEscape(item.variant || "-")}
                                    </td>

                                    <td class="parts-description">
                                        <strong>${skEscape(item.part)}</strong>
                                        <small>${skEscape(skGetPartDescription(item.part))}</small>
                                    </td>

                                    <td class="parts-rate">
                                        ${Number(item.unitPrice) > 0
                                            ? "₹" + Number(item.unitPrice).toFixed(2)
                                            : "Price on Request"}
                                    </td>

                                    <td class="parts-qty-cell">
                                        ${item.quantity}
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            `;
        }
    }

    // =============================================
    // PREPARE ENQUIRY
    // =============================================

    button.addEventListener("click", () => {
        const name = document.getElementById("customerName")?.value.trim() || "";
        const phone = document.getElementById("customerPhone")?.value.trim() || "";
        const note = document.getElementById("enquiryNote")?.value.trim() || "";

        if (!name) {
            alert("Please enter your name.");
            document.getElementById("customerName")?.focus();
            return;
        }

        if (!skCart.length) {
            alert("Your spare parts list is empty. Please select spare parts first.");
            return;
        }

        const lines = [
            "SPARE KING - PARTS ENQUIRY",
            "",
            `Customer: ${name}`,
            `Phone: ${phone || "Not provided"}`,
            `Bike: ${skBikeSummary() || "Not selected"}`,
            "",
            "REQUIRED SPARE PARTS:"
        ];

        skCart.forEach((item, index) => {
            lines.push(
                `${index + 1}. ${item.part} | Part Number: ${item.partNumber || "Not Provided"} | Qty: ${item.quantity} | Rate: ${Number(item.unitPrice) > 0 ? "₹" + item.unitPrice : "On Request"}`
            );

            lines.push(
                `Bike: ${item.brand || ""} ${item.model || ""} ${item.variant || ""}`
            );

            lines.push(`Description: ${skGetPartDescription(item.part)}`);
        });

        lines.push("");
        lines.push(`Additional details: ${note || "None"}`);
        lines.push("");
        lines.push("Please confirm availability, compatibility and final price.");

        const message = lines.join("\n");

        // Add your shop WhatsApp number with country code.
        // Example: 919876543210
        const whatsappNumber = "91XXXXXXXXXX";

        if (status) {
            status.textContent = message;
        }

        // WhatsApp number is not configured yet.
        if (whatsappNumber.includes("X")) {
            alert("Enquiry summary prepared successfully.");

            // NEW: Clear customer, bike and parts data.
            skClearEnquiryData();

            return;
        }

        // Open WhatsApp enquiry.
        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
            "_blank"
        );

        // NEW: Clear data after clicking Prepare Enquiry.
        skClearEnquiryData();
    });
}

// =============================================
// FIND SPARE PARTS PAGE
// =============================================

function initFindSparePage() {
    const searchButton = document.getElementById("runPartSearch");
    if (!searchButton) return;

    const queryInput = document.getElementById("partQuery");
    const brandInput = document.getElementById("findBrand");
    const modelInput = document.getElementById("findModel");
    const variantInput = document.getElementById("findVariant");
    const categoryInput = document.getElementById("findPartType");
    const results = document.getElementById("searchResults");

    searchButton.addEventListener("click", () => {
        const query = queryInput.value.trim().toLowerCase();
        const brand = brandInput.value.trim().toLowerCase();
        const model = modelInput.value.trim().toLowerCase();
        const variant = variantInput.value.trim().toLowerCase();
        const category = categoryInput.value.trim();

        if (!query && !brand && !model && !variant && !category) {
            results.innerHTML = "Enter a part name, part number or bike detail to search.";
            return;
        }

        const allParts = new Set([
            ...Object.keys(quoteOnlyParts || {}),
            ...Object.values(partGroups).flat()
        ]);

        let matches = [...allParts];

        if (query) {
            matches = matches.filter(part =>
                part.toLowerCase().includes(query)
            );
        }

        if (category) {
            const categoryParts = new Set(skPartsForCategory(category));
            matches = matches.filter(part => categoryParts.has(part));
        }

        if (!matches.length) {
            results.innerHTML = `
                <div class="empty-result">
                    No matching part names found in the preview catalogue.
                    Exact part-number lookup is not connected yet.
                </div>`;
            return;
        }

        results.innerHTML = `
            <div class="search-match-heading">
                <strong>${matches.length} matching part(s)</strong>
            </div>

            ${matches.map(part => `
                <div class="cart-row">
                    <strong>${skEscape(part)}</strong>
                    <span>Price on Request</span>
                </div>
            `).join("")}

            <p class="notice">
                Search results are catalogue name matches only.
                Bike compatibility, stock and part numbers must be verified by the shop.
            </p>
        `;

        if (brand || model || variant) {
            results.insertAdjacentHTML("afterbegin", `
                <p class="selected-summary">
                    Bike search:
                    ${skEscape([brand, model, variant].filter(Boolean).join(" · "))}
                </p>
            `);
        }
    });
}

// =============================================
// BACK BUTTONS
// =============================================

function initBackButtons() {
    document.querySelectorAll("[data-back]").forEach(button => {
        button.addEventListener("click", () => {
            const page = button.dataset.back;

            if (page) skGo(page);
        });
    });
}

// =============================================
// NAVBAR
// =============================================

function initNavbar() {
    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");

    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            links.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
        });
    });
}

// =============================================
// FOOTER YEAR
// =============================================

function initFooter() {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

// =============================================
// START THE CORRECT FUNCTION ON EACH PAGE
// =============================================

document.addEventListener("DOMContentLoaded", () => {
    initBrandPage();
    initBikeTypePage();
    initBikeModelPage();
    initBikeVariantPage();
    initSparePartsPage();
    initEnquiryPage();
    initFindSparePage();
    initBackButtons();
    initNavbar();
    initFooter();
});
