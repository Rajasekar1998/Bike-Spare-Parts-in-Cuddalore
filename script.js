// Demo catalogue. Replace sample prices and add the shop's actual models/parts when ready.
const bikeCatalog = {
    "Bajaj": {
        "Discover": {
            "Discover 100": {"Engine Oil":450,"Oil Filter":180,"Air Filter":220,"Piston Kit":1250,"Engine Assembly":6500,"Brake Shoe":280,"Front Brake Pad":350,"Clutch Cable":160,"Clutch Plate Set":850,"Chain Sprocket Kit":950,"Indicator":180,"Headlight Bulb":120,"Side Mirror":250,"Spark Plug":140},
            "Discover 125": {"Engine Oil":450,"Oil Filter":190,"Air Filter":240,"Piston Kit":1400,"Engine Assembly":6900,"Brake Shoe":300,"Front Brake Pad":370,"Clutch Cable":180,"Clutch Plate Set":900,"Chain Sprocket Kit":1050,"Indicator":190,"Headlight Bulb":130,"Side Mirror":260,"Spark Plug":150}
        },
        "Pulsar": {
            "Pulsar 150": {"Engine Oil":500,"Oil Filter":200,"Air Filter":260,"Piston Kit":1550,"Engine Assembly":7800,"Brake Shoe":320,"Front Brake Pad":350,"Rear Brake Pad":320,"Clutch Cable":190,"Clutch Plate Set":1050,"Chain Sprocket Kit":1250,"Indicator":220,"Headlight Bulb":150,"Side Mirror":300,"Spark Plug":160},
            "Pulsar 180": {"Engine Oil":550,"Oil Filter":220,"Air Filter":280,"Piston Kit":1750,"Engine Assembly":8500,"Brake Shoe":340,"Front Brake Pad":380,"Rear Brake Pad":350,"Clutch Cable":210,"Clutch Plate Set":1150,"Chain Sprocket Kit":1400,"Indicator":230,"Headlight Bulb":160,"Side Mirror":320,"Spark Plug":170},
            "Pulsar NS160": {"Engine Oil":600,"Oil Filter":240,"Air Filter":320,"Piston Kit":1900,"Engine Assembly":9200,"Front Brake Pad":420,"Rear Brake Pad":380,"Clutch Cable":230,"Clutch Plate Set":1250,"Chain Sprocket Kit":1650,"Indicator":250,"Headlight Bulb":180,"Side Mirror":350,"Spark Plug":180},
            "Pulsar NS200": {"Engine Oil":650,"Oil Filter":260,"Air Filter":350,"Piston Kit":2200,"Engine Assembly":10500,"Front Brake Pad":480,"Rear Brake Pad":420,"Clutch Cable":250,"Clutch Plate Set":1400,"Chain Sprocket Kit":1850,"Indicator":280,"Headlight Bulb":190,"Side Mirror":380,"Spark Plug":200}
        },
        "Platina": {
            "Platina 100": {"Engine Oil":400,"Oil Filter":170,"Air Filter":200,"Piston Kit":1150,"Engine Assembly":5900,"Brake Shoe":250,"Clutch Cable":150,"Clutch Plate Set":750,"Chain Sprocket Kit":850,"Indicator":160,"Headlight Bulb":110,"Side Mirror":220,"Spark Plug":130},
            "Platina 110": {"Engine Oil":430,"Oil Filter":180,"Air Filter":220,"Piston Kit":1250,"Engine Assembly":6200,"Brake Shoe":270,"Clutch Cable":160,"Clutch Plate Set":800,"Chain Sprocket Kit":900,"Indicator":170,"Headlight Bulb":120,"Side Mirror":230,"Spark Plug":140}
        }
    },
    "Yamaha": {
        "FZ": {
            "FZ-S FI": {"Engine Oil":550,"Oil Filter":220,"Air Filter":300,"Piston Kit":1800,"Engine Assembly":9000,"Front Brake Pad":420,"Rear Brake Pad":380,"Clutch Cable":220,"Clutch Plate Set":1200,"Chain Sprocket Kit":1450,"Indicator":250,"Headlight Bulb":180,"Side Mirror":350,"Spark Plug":180},
            "FZ V3": {"Engine Oil":550,"Oil Filter":220,"Air Filter":300,"Piston Kit":1800,"Engine Assembly":9000,"Front Brake Pad":420,"Rear Brake Pad":380,"Clutch Cable":220,"Clutch Plate Set":1200,"Chain Sprocket Kit":1450,"Indicator":250,"Headlight Bulb":180,"Side Mirror":350,"Spark Plug":180}
        },
        "R Series": {
            "R15 V3": {"Engine Oil":650,"Oil Filter":260,"Air Filter":380,"Piston Kit":2400,"Engine Assembly":11500,"Front Brake Pad":500,"Rear Brake Pad":450,"Clutch Cable":260,"Clutch Plate Set":1450,"Chain Sprocket Kit":1900,"Indicator":300,"Headlight Bulb":220,"Side Mirror":420,"Spark Plug":220},
            "R15 V4": {"Engine Oil":700,"Oil Filter":280,"Air Filter":400,"Piston Kit":2600,"Engine Assembly":12500,"Front Brake Pad":550,"Rear Brake Pad":480,"Clutch Cable":280,"Clutch Plate Set":1550,"Chain Sprocket Kit":2100,"Indicator":320,"Headlight Bulb":240,"Side Mirror":450,"Spark Plug":240}
        },
        "MT": {
            "MT-15": {"Engine Oil":650,"Oil Filter":260,"Air Filter":380,"Piston Kit":2400,"Engine Assembly":11500,"Front Brake Pad":500,"Rear Brake Pad":450,"Clutch Cable":260,"Clutch Plate Set":1450,"Chain Sprocket Kit":1900,"Indicator":300,"Headlight Bulb":220,"Side Mirror":420,"Spark Plug":220}
        }
    },
    "Honda": {
        "Shine": {
            "Shine 125": {"Engine Oil":450,"Oil Filter":190,"Air Filter":230,"Piston Kit":1350,"Engine Assembly":6800,"Brake Shoe":280,"Front Brake Pad":330,"Clutch Cable":170,"Clutch Plate Set":850,"Chain Sprocket Kit":1000,"Indicator":180,"Headlight Bulb":120,"Side Mirror":250,"Spark Plug":140},
            "SP 125": {"Engine Oil":500,"Oil Filter":210,"Air Filter":260,"Piston Kit":1500,"Engine Assembly":7400,"Brake Shoe":300,"Front Brake Pad":350,"Clutch Cable":190,"Clutch Plate Set":950,"Chain Sprocket Kit":1150,"Indicator":200,"Headlight Bulb":140,"Side Mirror":280,"Spark Plug":150}
        },
        "Unicorn": {
            "Unicorn 150": {"Engine Oil":550,"Oil Filter":220,"Air Filter":290,"Piston Kit":1750,"Engine Assembly":8500,"Front Brake Pad":400,"Clutch Cable":210,"Clutch Plate Set":1100,"Chain Sprocket Kit":1400,"Indicator":230,"Headlight Bulb":160,"Side Mirror":320,"Spark Plug":170},
            "Unicorn 160": {"Engine Oil":600,"Oil Filter":240,"Air Filter":320,"Piston Kit":1900,"Engine Assembly":9200,"Front Brake Pad":430,"Clutch Cable":230,"Clutch Plate Set":1200,"Chain Sprocket Kit":1550,"Indicator":250,"Headlight Bulb":180,"Side Mirror":350,"Spark Plug":180}
        },
        "Hornet": {
            "Hornet 2.0": {"Engine Oil":600,"Oil Filter":240,"Air Filter":330,"Piston Kit":1950,"Engine Assembly":9500,"Front Brake Pad":450,"Clutch Cable":240,"Clutch Plate Set":1250,"Chain Sprocket Kit":1650,"Indicator":260,"Headlight Bulb":180,"Side Mirror":360,"Spark Plug":190}
        }
    },
    "TVS": {
        "Apache": {
            "Apache RTR 160": {"Engine Oil":500,"Oil Filter":200,"Air Filter":280,"Piston Kit":1650,"Engine Assembly":8200,"Front Brake Pad":380,"Clutch Cable":200,"Clutch Plate Set":1050,"Chain Sprocket Kit":1300,"Indicator":220,"Headlight Bulb":150,"Side Mirror":300,"Spark Plug":160},
            "Apache RTR 200": {"Engine Oil":600,"Oil Filter":240,"Air Filter":330,"Piston Kit":2000,"Engine Assembly":9800,"Front Brake Pad":450,"Clutch Cable":240,"Clutch Plate Set":1250,"Chain Sprocket Kit":1650,"Indicator":260,"Headlight Bulb":180,"Side Mirror":350,"Spark Plug":190}
        },
        "Raider": {
            "Raider 125": {"Engine Oil":450,"Oil Filter":190,"Air Filter":240,"Piston Kit":1400,"Engine Assembly":7000,"Brake Shoe":280,"Clutch Cable":180,"Clutch Plate Set":900,"Chain Sprocket Kit":1100,"Indicator":200,"Headlight Bulb":140,"Side Mirror":270,"Spark Plug":150}
        },
        "Sport": {
            "TVS Sport": {"Engine Oil":400,"Oil Filter":170,"Air Filter":200,"Piston Kit":1150,"Engine Assembly":5900,"Brake Shoe":250,"Clutch Cable":150,"Clutch Plate Set":750,"Chain Sprocket Kit":850,"Indicator":160,"Headlight Bulb":110,"Side Mirror":220,"Spark Plug":130}
        }
    },
    "Hero": {
        "Splendor": {
            "Splendor Plus": {"Engine Oil":400,"Oil Filter":170,"Air Filter":210,"Piston Kit":1200,"Engine Assembly":6100,"Brake Shoe":250,"Clutch Cable":150,"Clutch Plate Set":780,"Chain Sprocket Kit":900,"Indicator":160,"Headlight Bulb":110,"Side Mirror":220,"Spark Plug":130},
            "Splendor iSmart": {"Engine Oil":430,"Oil Filter":180,"Air Filter":230,"Piston Kit":1300,"Engine Assembly":6500,"Brake Shoe":270,"Clutch Cable":160,"Clutch Plate Set":820,"Chain Sprocket Kit":950,"Indicator":170,"Headlight Bulb":120,"Side Mirror":230,"Spark Plug":140}
        },
        "Passion": {
            "Passion Pro": {"Engine Oil":420,"Oil Filter":175,"Air Filter":220,"Piston Kit":1250,"Engine Assembly":6300,"Brake Shoe":260,"Clutch Cable":160,"Clutch Plate Set":800,"Chain Sprocket Kit":950,"Indicator":170,"Headlight Bulb":120,"Side Mirror":230,"Spark Plug":140}
        },
        "HF": {
            "HF Deluxe": {"Engine Oil":380,"Oil Filter":160,"Air Filter":190,"Piston Kit":1100,"Engine Assembly":5600,"Brake Shoe":240,"Clutch Cable":145,"Clutch Plate Set":720,"Chain Sprocket Kit":800,"Indicator":150,"Headlight Bulb":100,"Side Mirror":210,"Spark Plug":120}
        }
    },
    "Suzuki": {
        "Access": {
            "Access 125": {"Engine Oil":450,"Oil Filter":180,"Air Filter":260,"Drive Belt":950,"Roller Set":550,"Brake Shoe":280,"Front Brake Pad":350,"Indicator":190,"Headlight Bulb":130,"Side Mirror":260,"Spark Plug":150}
        },
        "Gixxer": {
            "Gixxer 150": {"Engine Oil":550,"Oil Filter":220,"Air Filter":300,"Piston Kit":1800,"Engine Assembly":9000,"Front Brake Pad":420,"Clutch Cable":220,"Clutch Plate Set":1200,"Chain Sprocket Kit":1450,"Indicator":250,"Headlight Bulb":180,"Side Mirror":350,"Spark Plug":180},
            "Gixxer SF": {"Engine Oil":600,"Oil Filter":240,"Air Filter":330,"Piston Kit":2000,"Engine Assembly":9800,"Front Brake Pad":450,"Clutch Cable":240,"Clutch Plate Set":1250,"Chain Sprocket Kit":1650,"Indicator":270,"Headlight Bulb":190,"Side Mirror":370,"Spark Plug":190}
        }
    }
};

const partGroups = {
    "Engine Parts": ["Engine Oil", "Oil Filter", "Air Filter", "Piston Kit", "Engine Assembly", "Spark Plug"],
    "Brake Parts": ["Brake Shoe", "Front Brake Pad", "Rear Brake Pad", "Brake Disc"],
    "Clutch & Drive": ["Clutch Cable", "Clutch Plate Set", "Chain Sprocket Kit", "Drive Belt", "Roller Set"],
    "Electrical & Lights": ["Indicator", "Headlight Bulb", "Horn", "Battery"],
    "Accessories": ["Side Mirror", "Lever Set", "Handle Grip"]
};

const brandSelect = document.getElementById("brandSelect");
const modelSelect = document.getElementById("modelSelect");
const variantSelect = document.getElementById("variantSelect");
const partSelect = document.getElementById("partSelect");
const quantityInput = document.getElementById("quantityInput");
const amountDisplay = document.getElementById("amountDisplay");
const addPartButton = document.getElementById("addPartButton");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const partsForm = document.getElementById("partsForm");

let activeCategory = "All Parts";
let selectedParts = [];

function money(amount) {
    return amount.toLocaleString("en-IN", {style:"currency", currency:"INR"});
}

function fillSelect(selectElement, items, placeholder) {
    selectElement.innerHTML = `<option value="">${placeholder}</option>`;
    items.forEach(function(item) {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        selectElement.appendChild(option);
    });
    selectElement.disabled = items.length === 0;
}

function resetSelect(selectElement, placeholder) {
    selectElement.innerHTML = `<option value="">${placeholder}</option>`;
    selectElement.disabled = true;
}

function getCurrentParts() {
    const brand = brandSelect.value;
    const model = modelSelect.value;
    const variant = variantSelect.value;
    if (!brand || !model || !variant) return {};
    return bikeCatalog[brand][model][variant] || {};
}

function getFilteredParts() {
    const parts = getCurrentParts();
    const names = Object.keys(parts);
    if (activeCategory === "All Parts") return names;
    const allowed = partGroups[activeCategory] || [];
    return names.filter(function(name) { return allowed.includes(name); });
}

function updatePartOptions() {
    const parts = getFilteredParts();
    fillSelect(partSelect, parts, parts.length ? "Select spare part" : "No matching parts for this category");
    updateUnitPrice();
}

function updateUnitPrice() {
    const part = partSelect.value;
    const price = getCurrentParts()[part] || 0;
    amountDisplay.textContent = money(price);
    addPartButton.disabled = !part || price <= 0;
}

function renderCart() {
    cartItems.innerHTML = "";
    if (selectedParts.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">No parts added yet. Select a part and click “Add This Part to List”.</p>';
    }

    selectedParts.forEach(function(item, index) {
        const row = document.createElement("div");
        row.className = "cart-row";
        const details = document.createElement("div");
        const name = document.createElement("div");
        name.className = "cart-row-name";
        name.textContent = `${item.part} × ${item.quantity}`;
        const meta = document.createElement("div");
        meta.className = "cart-row-meta";
        meta.textContent = `${item.brand} · ${item.model} · ${item.variant} · ${money(item.unitPrice)} each`;
        details.appendChild(name);
        details.appendChild(meta);

        const price = document.createElement("div");
        price.className = "cart-row-price";
        price.textContent = money(item.unitPrice * item.quantity);

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", function() {
            selectedParts.splice(index, 1);
            renderCart();
        });

        row.appendChild(details);
        row.appendChild(price);
        row.appendChild(remove);
        cartItems.appendChild(row);
    });

    const totalQuantity = selectedParts.reduce(function(sum, item) { return sum + item.quantity; }, 0);
    const total = selectedParts.reduce(function(sum, item) { return sum + item.unitPrice * item.quantity; }, 0);
    cartCount.textContent = `${selectedParts.length} PART${selectedParts.length === 1 ? "" : "S"} · ${totalQuantity} QTY`;
    cartTotal.textContent = money(total);
}

Object.keys(bikeCatalog).forEach(function(brand) {
    const option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;
    brandSelect.appendChild(option);
});

brandSelect.addEventListener("change", function() {
    resetSelect(modelSelect, "Select model");
    resetSelect(variantSelect, "Select model first");
    resetSelect(partSelect, "Select variant first");
    if (brandSelect.value) fillSelect(modelSelect, Object.keys(bikeCatalog[brandSelect.value]), "Select model");
    updateUnitPrice();
});

modelSelect.addEventListener("change", function() {
    resetSelect(variantSelect, "Select variant");
    resetSelect(partSelect, "Select variant first");
    if (brandSelect.value && modelSelect.value) {
        fillSelect(variantSelect, Object.keys(bikeCatalog[brandSelect.value][modelSelect.value]), "Select variant");
    }
    updateUnitPrice();
});

variantSelect.addEventListener("change", updatePartOptions);
partSelect.addEventListener("change", updateUnitPrice);

quantityInput.addEventListener("input", function() {
    const quantity = Math.max(1, Number(quantityInput.value) || 1);
    if (Number(quantityInput.value) < 1) quantityInput.value = 1;
});

addPartButton.addEventListener("click", function() {
    const part = partSelect.value;
    const unitPrice = getCurrentParts()[part] || 0;
    if (!part || unitPrice <= 0) return;

    const item = {
        brand: brandSelect.value,
        model: modelSelect.value,
        variant: variantSelect.value,
        part: part,
        quantity: Math.max(1, Number(quantityInput.value) || 1),
        unitPrice: unitPrice
    };

    // If the same part for the same bike is added again, increase its quantity.
    const existing = selectedParts.find(function(entry) {
        return entry.brand === item.brand && entry.model === item.model &&
            entry.variant === item.variant && entry.part === item.part;
    });
    if (existing) existing.quantity += item.quantity;
    else selectedParts.push(item);

    renderCart();
    partSelect.value = "";
    quantityInput.value = 1;
    updateUnitPrice();
});

document.querySelectorAll(".category-card").forEach(function(card) {
    card.addEventListener("click", function() {
        activeCategory = card.dataset.category;
        document.getElementById("parts-finder").scrollIntoView({behavior:"smooth"});
        if (variantSelect.value) updatePartOptions();
        document.querySelectorAll(".category-card").forEach(function(item) {
            item.classList.toggle("selected-category", item === card);
        });
    });
});

partsForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (selectedParts.length === 0) {
        alert("Please add at least one spare part to your list before sending the enquiry.");
        return;
    }

    const customerName = document.getElementById("customerName").value.trim() || "Not provided";
    const lines = [
        "Hello Spare King, I need these spare parts.",
        "",
        `Name: ${customerName}`,
        ...selectedParts.map(function(item, index) {
            return `${index + 1}. ${item.brand} ${item.variant} - ${item.part} | Qty: ${item.quantity} | Sample amount: ${money(item.unitPrice * item.quantity)}`;
        }),
        "",
        `Estimated total: ${money(selectedParts.reduce(function(sum, item) { return sum + item.unitPrice * item.quantity; }, 0))}`,
        "",
        "Please confirm actual price and availability."
    ];
    const message = lines.join("\n");

    // Replace with the shop's real WhatsApp number, including country code.
    const whatsappNumber = "91XXXXXXXXXX";
    if (whatsappNumber.includes("X")) {
        alert("Your multi-item enquiry is ready. Add the shop's real WhatsApp number in script.js to enable WhatsApp sending.");
        return;
    }
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function() {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCart();
updateUnitPrice();
