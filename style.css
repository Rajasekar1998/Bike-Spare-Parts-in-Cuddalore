
/* =====================================
   SPARE KING - MAIN STYLESHEET
===================================== */

:root {
    --red: #e31b23;
    --red-dark: #b90f17;
    --black: #101114;
    --panel: #191b20;
    --card: #22252d;
    --muted: #a7a9ae;

    --white: #fff;
    --line: rgba(255,255,255,.12);
    --light: #f2f3f5;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
}

body {
    font-family: 'Inter', Arial, sans-serif;
    background: var(--black);
    color: var(--white);
    line-height: 1.6;
}

a {
    color: inherit;
    text-decoration: none;
}

button, input, select {
    font: inherit;
}

button {
    cursor: pointer;
}

.container {
    width: min(1240px, 90%);
    margin: auto;
}

/* NAVBAR */

.site-header {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: rgba(13,14,17,.97);
    border-bottom: 1px solid var(--line);
    backdrop-filter: blur(14px);
}

.navbar {
    min-height: 82px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--white);
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 25px;
    font-weight: 800;
    letter-spacing: .5px;
    line-height: .9;
    flex-shrink: 0;
}

.brand img {
    width: 60px;
    height: 60px;
    object-fit: contain;
}

.brand b {
    color: var(--red);
}

.brand small {
    display: block;
    margin-top: 7px;
    color: #b9bbc0;
    font: 700 9px 'Inter', sans-serif;
    letter-spacing: 3px;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 10px;
}

.nav-links a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 42px;
    padding: 0 15px;
    border: 1px solid transparent;
    border-radius: 999px;
    color: #e4e4e6;
    font-size: 12px;
    font-weight: 700;
    transition: .2s ease;
}

.nav-links a:hover,
.nav-links a:focus-visible {
    color: #fff;
    background: rgba(227,27,35,.16);
    border-color: var(--red);
    outline: none;
}

.menu-toggle {
    display: none;
    border: 1px solid #555;
    border-radius: 6px;
    background: transparent;
    color: #fff;
    font-size: 23px;
    padding: 6px 12px;
}

/* HERO */

.hero {
    position: relative;
    overflow: hidden;
    background: var(--black);
    color: #fff;
    padding: 85px 0 78px;
}

.hero:before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: .12;
    background:
        linear-gradient(135deg, transparent 65%, var(--red) 65.2%, transparent 65.8%),
        repeating-linear-gradient(120deg, transparent 0 90px, rgba(255,255,255,.05) 91px 92px);
    pointer-events: none;
}

.hero-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    right: -150px;
    top: -220px;
    background: radial-gradient(circle, rgba(227,27,35,.22), transparent 68%);
}

.hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.08fr .92fr;
    gap: 55px;
    align-items: center;
}

.eyebrow,
.section-kicker {
    color: var(--red);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2.5px;
}

.eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 22px;
}

.eyebrow span {
    width: 28px;
    height: 3px;
    background: var(--red);
}

.hero h1,
.section-heading h2,
.finder-intro h2,
.contact-inner h2 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(55px, 6.5vw, 88px);
    font-weight: 800;
    line-height: .91;
    letter-spacing: -1px;
}

em {
    color: var(--red);
    font-style: normal;
}

.red-rule {
    width: 70px;
    height: 5px;
    background: var(--red);
    margin: 27px 0 22px;
}

.hero-lead {
    font-size: 18px;
    font-weight: 800;
    margin-bottom: 9px;
}

.hero-text {
    max-width: 570px;
    color: #bfc0c4;
    font-size: 14px;
    line-height: 1.85;
}

.hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 13px;
    margin-top: 28px;
}

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    min-height: 49px;
    padding: 14px 22px;
    font-size: 12px;
    font-weight: 800;
    transition: .25s;
    cursor: pointer;
    border: 1px solid transparent;
}

.btn-red {
    background: var(--red);
    color: #fff;
}

.btn-red:hover {
    background: #fff;
    color: #111;
}

.btn-outline {
    border-color: #65666b;
    color: #fff;
}

.btn-outline:hover {
    border-color: #fff;
    background: #fff;
    color: #111;
}

.btn span {
    font-size: 18px;
}

.hero-highlights {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 36px;
    padding-top: 21px;
    border-top: 1px solid var(--line);
    color: #d2d3d5;
    font-size: 11px;
    font-weight: 600;
}

.hero-highlights span::first-letter {
    color: var(--red);
}

.hero-visual {
    min-height: 430px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
}

.hero-visual:before {
    content: "";
    position: absolute;
    width: 390px;
    height: 390px;
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 50%;
    box-shadow:
        0 0 0 25px rgba(255,255,255,.025),
        0 0 0 55px rgba(255,255,255,.018);
    z-index: -1;
}

.visual-orbit {
    position: absolute;
    width: 440px;
    height: 440px;
    border: 2px solid transparent;
    border-top-color: var(--red);
    border-radius: 50%;
    transform: rotate(-28deg);
    z-index: -1;
}

.hero-logo {
    width: min(100%, 510px);
    max-height: 390px;
    object-fit: contain;
    filter: drop-shadow(0 20px 25px rgba(0,0,0,.4));
}

.visual-caption {
    position: absolute;
    right: 0;
    bottom: 8px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 14px 18px;
    border-left: 3px solid var(--red);
    background: #1a1b20;
}

.visual-caption b {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 20px;
    letter-spacing: 1px;
}

.visual-caption span {
    color: #aeb0b5;
    font-size: 8px;
    letter-spacing: 2px;
}

/* CATEGORIES */

.category-section {
    padding: 75px 0 82px;
    background: #191b20;
    color: #fff;
}

.section-heading {
    text-align: center;
}

.section-heading h2 {
    margin-top: 12px;
    font-size: 52px;
    color: #fff;
}

.section-heading p {
    margin-top: 12px;
    color: #b8bbc2;
    font-size: 14px;
}

.category-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin-top: 35px;
}

.category-card {
    position: relative;
    width: 100%;
    min-height: 190px;
    padding: 25px;
    background: #24262d;
    color: #fff;
    border: 1px solid #3a3d46;
    text-align: left;
    cursor: pointer;
    box-shadow: none;
    font-family: 'Inter', sans-serif;
    transition: .25s;
}

.category-card:hover,
.category-card:focus-visible {
    background: #2d2023;
    border-color: var(--red);
    outline: none;
    box-shadow: 0 12px 28px rgba(0,0,0,.2);
    transform: translateY(-4px);
}

.category-card > span {
    position: absolute;
    right: 20px;
    top: 18px;
    color: #a7a9b0;
    font-size: 11px;
    font-weight: 800;
}

.category-icon {
    width: 43px;
    height: 43px;
    display: grid;
    place-items: center;
    background: #3a2024;
    color: #ff454c;
    font-size: 25px;
    font-weight: 800;
}

.category-card h3 {
    margin-top: 23px;
    color: #fff;
    font: 700 27px 'Barlow Condensed', sans-serif;
    text-transform: uppercase;
}

.category-card p {
    margin-top: 6px;
    color: #c0c2c8;
    font-size: 12px;
    line-height: 1.6;
}

.category-card-all .category-icon {
    font: 800 14px 'Inter', sans-serif;
}

/* FINDER */

.finder-section {
    padding: 90px 0;
    background: #111216;
    color: #fff;
    position: relative;
    overflow: hidden;
}

.finder-section:after {
    content: "";
    position: absolute;
    width: 520px;
    height: 520px;
    left: -300px;
    bottom: -280px;
    border: 80px solid rgba(227,27,35,.06);
    border-radius: 50%;
}

.finder-layout {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: .72fr 1.28fr;
    gap: 65px;
    align-items: start;
}

.finder-intro {
    position: sticky;
    top: 125px;
    padding-top: 20px;
}

.finder-intro h2 {
    margin-top: 18px;
    font-size: 62px;
}

.finder-intro > p {
    max-width: 370px;
    margin-top: 20px;
    color: #b9bbc0;
    font-size: 14px;
    line-height: 1.9;
}

.finder-note {
    display: flex;
    gap: 12px;
    margin-top: 35px;
    padding: 17px;
    max-width: 370px;
    background: #1c1e24;
    border-left: 3px solid var(--red);
}

.finder-note > span {
    flex: 0 0 22px;
    width: 22px;
    height: 22px;
    display: grid;
    place-items: center;
    background: var(--red);
    border-radius: 50%;
    font-weight: 800;
}

.finder-note p {
    color: #bfc0c4;
    font-size: 12px;
    line-height: 1.7;
}

.finder-note b {
    color: #fff;
    font-size: 13px;
}

.finder-card {
    padding: 38px;
    background: #fff;
    color: #17181b;
    border-top: 4px solid var(--red);
    box-shadow: 0 20px 55px rgba(0,0,0,.28);
}

.finder-card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 22px;
    margin-bottom: 24px;
    border-bottom: 1px solid #e8e8eb;
}

.finder-card-head .section-kicker {
    font-size: 11px;
    letter-spacing: 1.8px;
}

.finder-card-head h3 {
    margin-top: 5px;
    font: 800 36px 'Barlow Condensed', sans-serif;
    text-transform: uppercase;
}

.finder-step {
    color: #999ca3;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
}

.form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 19px 16px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 9px;
    min-width: 0;
}

.field > span {
    color: #373940;
    font-size: 13px;
    font-weight: 800;
}

.field select,
.field input {
    width: 100%;
    height: 54px;
    padding: 0 13px;
    border: 1px solid #d9dbe0;
    border-radius: 0;
    outline: none;
    background: #fff;
    color: #24262b;
    font: 500 14px 'Inter', sans-serif;
}

.field select:focus,
.field input:focus {
    border-color: var(--red);
    box-shadow: 0 0 0 3px rgba(227,27,35,.08);
}

.field select:disabled {
    background: #f1f2f4;
    color: #9b9da3;
    cursor: not-allowed;
}

.field-wide {
    grid-column: 1 / -1;
}

.amount-box {
    height: 54px;
    display: flex;
    align-items: center;
    padding: 0 13px;
    background: #fff1f1;
    border: 1px solid #f4c8ca;
    color: var(--red-dark);
    font-size: 19px;
    font-weight: 800;
}

.part-summary {
    display: flex;
    gap: 13px;
    align-items: flex-start;
    margin: 23px 0;
    padding: 16px;
    background: #f4f5f7;
    border: 1px solid #e7e8eb;
}

.summary-icon {
    width: 27px;
    height: 27px;
    flex: 0 0 27px;
    display: grid;
    place-items: center;
    background: #17181b;
    color: #fff;
    font-weight: 800;
}

.part-summary b {
    font-size: 12px;
}

.part-summary p {
    margin-top: 5px;
    color: #73767d;
    font-size: 11px;
    line-height: 1.7;
}

.customer-field {
    margin-bottom: 18px;
}

.submit-btn {
    width: 100%;
    border: 0;
    font-family: 'Inter', sans-serif;
}

.form-footnote {
    margin-top: 12px;
    color: #898c93;
    font-size: 11px;
    line-height: 1.6;
    text-align: center;
}

.btn-dark {
    background: #202228;
    color: #fff;
    border-color: #202228;
}

.btn-dark:hover {
    background: var(--red);
    border-color: var(--red);
}

.add-part-btn {
    width: 100%;
    margin-top: 18px;
    min-height: 52px;
}

.add-part-btn:disabled {
    opacity: .45;
    cursor: not-allowed;
}

/* CART */

.cart-panel {
    margin-top: 25px;
    padding: 20px;
    border: 1px solid #dedfe3;
    background: #f4f5f7;
}

.cart-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding-bottom: 14px;
    border-bottom: 1px solid #dfe0e4;
}

.cart-heading .section-kicker {
    font-size: 10px;
}

.cart-heading h4 {
    margin-top: 4px;
    font: 800 26px 'Barlow Condensed', sans-serif;
    text-transform: uppercase;
}

.cart-heading > span {
    color: #666a72;
    font-size: 11px;
    font-weight: 800;
}

.cart-items {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 14px 0;
}

.empty-cart {
    color: #777b83;
    font-size: 13px;
    line-height: 1.7;
}

.cart-row {
    display: grid;
    grid-template-columns: minmax(0,1fr) auto auto;
    gap: 14px;
    align-items: center;
    padding: 13px;
    background: #fff;
    border: 1px solid #e1e2e6;
}

.cart-row-name {
    color: #22242a;
    font-size: 13px;
    font-weight: 800;
}

.cart-row-meta {
    margin-top: 5px;
    color: #777b83;
    font-size: 11px;
    line-height: 1.6;
}

.cart-row-price {
    color: #24262b;
    font-size: 13px;
    font-weight: 800;
    white-space: nowrap;
}

.cart-quantity {
    width: 75px;
    height: 38px;
    padding: 5px;
    border: 1px solid #d9dbe0;
    color: #222;
    background: #fff;
}

.remove-item {
    border: 0;
    background: #ffe7e8;
    color: #c5161d;
    padding: 8px 10px;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
}

.remove-item:hover {
    background: #e31b23;
    color: #fff;
}

.cart-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #dfe0e4;
    padding-top: 15px;
    color: #363941;
    font-size: 13px;
    font-weight: 700;
}

.cart-total strong {
    color: var(--red-dark);
    font-size: 21px;
}

/* BIKE SELECTOR */

.bike-selector-section {
    padding: 76px 0 82px;
    background: #111216;
    color: #fff;
}

.bike-selector-heading h2 {
    color: #fff;
}

.selector-progress {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
    margin: 32px auto 24px;
    max-width: 780px;
    color: #777b84;
}

.selector-step {
    display: flex;
    align-items: center;
    gap: 7px;
    white-space: nowrap;
    font-size: 11px;
    font-weight: 800;
}

.selector-step b {
    font-size: 10px;
    letter-spacing: 1px;
}

.selector-step.active,
.selector-step.done {
    color: #fff;
}

.selector-line {
    height: 1px;
    width: 55px;
    background: #454750;
}

.selector-panel {
    max-width: 1050px;
    margin: auto;
    padding: 30px;
    background: #1c1e24;
    border: 1px solid #343741;
    border-top: 3px solid var(--red);
}

.selector-stage h3 {
    margin-bottom: 20px;
    font: 800 29px 'Barlow Condensed', sans-serif;
    text-transform: uppercase;
}

.selector-stage-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 22px;
}

.selector-stage-head h3 {
    margin: 5px 0 0;
}

.selector-back {
    padding: 10px 13px;
    border: 1px solid #555965;
    background: transparent;
    color: #fff;
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
}

.brand-choice-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0,1fr));
    gap: 12px;
}

.brand-choice,
.bike-type-card,
.bike-model-card,
.parts-category-choice {
    color: #fff;
    text-align: left;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    border: 1px solid #3b3e48;
    background: #252831;
    transition: .2s;
}

.brand-choice {
    min-height: 115px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 14px 8px;
}

.brand-mark {
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #3a2024;
    color: #ff555c;
    font: 800 18px 'Barlow Condensed', sans-serif;
    border: 1px solid rgba(227,27,35,.45);
}

.brand-choice strong {
    font-size: 12px;
}

.brand-choice:hover,
.brand-choice:focus-visible,
.bike-type-card:hover,
.bike-model-card:hover,
.parts-category-choice:hover {
    border-color: var(--red);
    background: #302328;
    transform: translateY(-3px);
    outline: none;
}

.bike-type-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 14px;
}

.bike-type-card {
    min-height: 145px;
    padding: 22px;
}

.bike-type-card .type-icon {
    display: block;
    margin-bottom: 15px;
    font-size: 28px;
}

.bike-type-card strong,
.bike-type-card small {
    display: block;
}

.bike-type-card strong {
    font: 800 23px 'Barlow Condensed', sans-serif;
    text-transform: uppercase;
}

.bike-type-card small {
    margin-top: 6px;
    color: #b9bbc2;
    font-size: 11px;
}

.bike-model-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 15px;
}

.bike-model-card {
    overflow: hidden;
    padding: 0;
}

.bike-model-card img {
    display: block;
    width: 100%;
    height: 135px;
    object-fit: cover;
    background: #343741;
}

.bike-model-card .model-card-info {
    display: block;
    padding: 15px;
}

.bike-model-card strong {
    display: block;
    font-size: 14px;
}

.bike-model-card small {
    display: block;
    margin-top: 6px;
    color: #b9bbc2;
    font-size: 10px;
}

.selector-help {
    margin: -8px 0 18px;
    color: #b9bbc2;
    font-size: 13px;
    line-height: 1.7;
}

.parts-category-choices {
    display: grid;
    grid-template-columns: repeat(5,1fr);
    gap: 10px;
    border: 0;
    background: transparent;
}

.parts-category-choice {
    min-height: 95px;
    padding: 13px;
    text-align: center;
}

.parts-category-choice span {
    display: block;
    margin-bottom: 8px;
    color: #ff555c;
    font-size: 23px;
}

.parts-category-choice strong {
    font-size: 11px;
}

.selector-continue {
    margin-top: 22px;
}

.selector-catalogue-note {
    max-width: 900px;
    margin: 18px auto 0;
    padding: 13px 16px;
    color: #d4d6dc;
    background: #20232b;
    border-left: 3px solid var(--red);
    font-size: 12px;
    line-height: 1.75;
    text-align: center;
}

.brand-search-label {
    display: block;
    margin: 0 0 7px;
    color: #c6c8ce;
    font-size: 11px;
    font-weight: 700;
}

.brand-search-input {
    display: block;
    width: 100%;
    max-width: 440px;
    height: 46px;
    margin-bottom: 18px;
    padding: 0 13px;
    color: #fff;
    background: #111319;
    border: 1px solid #454954;
    outline: none;
    font: 500 13px 'Inter', sans-serif;
}

.brand-search-input:focus {
    border-color: var(--red);
    box-shadow: 0 0 0 3px rgba(227,27,35,.12);
}

/* SEPARATE PAGE LAYOUT */

.gateway-section {
    padding: 58px 0;
    background: #191b20;
    color: #fff;
    border-top: 1px solid rgba(255,255,255,.08);
}

.gateway-dark {
    background: #111216;
}

.gateway-grid {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 28px;
}

.gateway-grid h2 {
    margin-top: 10px;
    font: 800 clamp(34px,4.5vw,54px)/.98 'Barlow Condensed', sans-serif;
}

.gateway-grid p {
    margin-top: 12px;
    color: #c0c2c8;
    font-size: 13px;
    line-height: 1.8;
    max-width: 620px;
}

.page-shell {
    min-height: calc(100vh - 150px);
    padding: 58px 0 76px;
    background: linear-gradient(145deg,#111318,#1b1d23);
    color: #f5f5f7;
}

.page-heading {
    text-align: center;
    margin: 0 auto 28px;
    max-width: 850px;
}

.page-heading h1 {
    margin-top: 10px;
    font: 800 clamp(40px,5vw,64px)/.95 'Barlow Condensed', sans-serif;
}

.page-heading p {
    margin-top: 13px;
    color: #b8bbc2;
    font-size: 13px;
    line-height: 1.8;
}

.page-panel {
    max-width: 1120px;
    margin: auto;
    padding: clamp(18px,3vw,32px);
    border: 1px solid #363943;
    border-radius: 18px;
    background: #17191f;
    box-shadow: 0 22px 60px rgba(0,0,0,.25);
}

.page-topline {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 20px;
}

.page-topline strong {
    font: 800 26px 'Barlow Condensed', sans-serif;
}

.page-topline a,
.text-link {
    color: #ff646b;
    font-size: 12px;
    font-weight: 800;
}

.page-grid {
    display: grid;
    grid-template-columns: repeat(3,minmax(0,1fr));
    gap: 14px;
}

.choice-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 9px;
    min-height: 145px;
    padding: 20px;
    border: 1px solid #3c404a;
    border-radius: 14px;
    background: #22252d;
    color: #fff;
    text-align: left;
    cursor: pointer;
    transition: .2s;
}

.choice-card:hover,
.choice-card:focus-visible {
    transform: translateY(-3px);
    border-color: var(--red);
    background: #2b2227;
    outline: none;
}

.choice-card strong {
    font-size: 15px;
}

.choice-card small {
    color: #aeb1bb;
    font-size: 11px;
    line-height: 1.6;
}

.choice-card .mark {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: #f4f4f5;
    color: #17181b;
    font-size: 12px;
    font-weight: 900;
}

.progress-row {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 auto 24px;
}

.progress-pill {
    padding: 9px 13px;
    border: 1px solid #3b3e47;
    border-radius: 99px;
    color: #aeb1bb;
    background: #1a1c22;
    font-size: 10px;
    font-weight: 800;
}

.progress-pill.active,
.progress-pill.done {
    border-color: var(--red);
    color: #fff;
    background: rgba(227,27,35,.16);
}

.back-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
}

.back-row button {
    padding: 9px 13px;
    border: 1px solid #555a66;
    border-radius: 99px;
    background: transparent;
    color: #fff;
    font-weight: 700;
    cursor: pointer;
}

.selected-summary {
    margin: 16px 0;
    padding: 14px;
    border-radius: 10px;
    background: rgba(227,27,35,.08);
    border: 1px solid rgba(227,27,35,.25);
    color: #fff;
    font-size: 12px;
    line-height: 1.7;
}

.variant-list {
    display: grid;
    grid-template-columns: repeat(3,minmax(0,1fr));
    gap: 12px;
}

.variant-option {
    padding: 17px;
    border: 1px solid #3c404a;
    border-radius: 12px;
    background: #22252d;
    color: #fff;
    text-align: left;
    cursor: pointer;
}

.variant-option:hover {
    border-color: var(--red);
    background: #2b2227;
}

.variant-option strong {
    display: block;
    font-size: 14px;
}

.variant-option small {
    display: block;
    margin-top: 7px;
    color: #aeb1bb;
    font-size: 10px;
    line-height: 1.5;
}

.notice {
    margin-top: 18px;
    padding: 13px 15px;
    border: 1px solid rgba(227,27,35,.4);
    background: rgba(227,27,35,.09);
    color: #d9dbe1;
    font-size: 11px;
    line-height: 1.7;
}

.form-stack {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

.form-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.form-field.wide {
    grid-column: 1 / -1;
}

.form-field label {
    color: #d7d9df;
    font-size: 11px;
    font-weight: 800;
}

.form-field input,
.form-field select {
    height: 48px;
    width: 100%;
    padding: 0 13px;
    border: 1px solid #454954;
    background: #101217;
    color: #fff;
    border-radius: 8px;
    font: 500 13px 'Inter', sans-serif;
}

.result-list {
    display: grid;
    gap: 10px;
    margin-top: 20px;
}

.result-item {
    padding: 15px;
    border: 1px solid #3c404a;
    border-radius: 10px;
    background: #22252d;
}

.result-item strong {
    display: block;
    color: #fff;
    font-size: 13px;
}

.result-item p {
    margin-top: 5px;
    color: #b8bbc2;
    font-size: 11px;
    line-height: 1.7;
}

.empty-result {
    padding: 20px;
    border: 1px dashed #515560;
    border-radius: 10px;
    color: #b8bbc2;
    font-size: 12px;
    line-height: 1.7;
}

/* CHOOSE BIKE TYPE PAGE */

.choose-bike-page {
    min-height: 75vh;
    padding: 45px 0 75px;
    background: #101114;
    color: #fff;
}

.choose-bike-heading {
    margin-bottom: 12px;
    font-size: clamp(30px,5vw,46px);
    font-weight: 800;
    text-align: center;
}

.choose-bike-heading h1 {
    font-size: inherit;
}

.choose-bike-heading p {
    margin-top: 10px;
    color: var(--muted);
    font-size: 14px;
    font-weight: 400;
}

.choose-type-heading {
    margin: 28px 0;
    color: #fff;
    font-size: 23px;
    font-weight: 700;
    text-align: center;
}

.bike-type-image-grid {
    display: grid;
    grid-template-columns: repeat(3,minmax(0,1fr));
    gap: 20px;
}

.bike-type-image-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0;
    border: 1px solid #383c46;
    border-radius: 14px;
    background: #202228;
    color: #fff;
    cursor: pointer;
    transition: .25s ease;
}

.bike-type-image-card:hover,
.bike-type-image-card:focus-visible {
    transform: translateY(-5px);
    border-color: var(--red);
    box-shadow: 0 12px 28px rgba(0,0,0,.3);
    outline: none;
}

.bike-type-image-card img {
    display: block;
    width: 100%;
    height: 190px;
    object-fit: contain;
    padding: 12px;
}

.bike-type-image-card h3 {
    width: 100%;
    padding: 13px;
    font-size: 17px;
    text-align: center;
}

/* LOCAL SEO + DELIVERY */

.delivery-highlight {
    color: #fff !important;
    background: rgba(227,27,35,.18);
    border: 1px solid rgba(227,27,35,.55);
    padding: 9px 12px;
    letter-spacing: .6px;
}

.local-seo-section {
    padding: 72px 0;
    background: #202229;
    color: #fff;
    border-top: 1px solid rgba(255,255,255,.08);
}

.local-seo-inner {
    max-width: 1000px;
}

.local-seo-inner h2 {
    margin-top: 13px;
    font: 800 clamp(36px,4.5vw,55px)/1 'Barlow Condensed', sans-serif;
}

.local-seo-inner > p {
    margin-top: 20px;
    color: #c4c6cc;
    font-size: 14px;
    line-height: 1.95;
}

.local-seo-points {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 14px;
    margin-top: 28px;
}

.local-seo-points div {
    padding: 18px;
    background: #292c34;
    border-left: 3px solid var(--red);
}

.local-seo-points b,
.local-seo-points span {
    display: block;
}

.local-seo-points b {
    font-size: 13px;
    color: #fff;
}

.local-seo-points span {
    margin-top: 8px;
    color: #b7bac2;
    font-size: 12px;
    line-height: 1.7;
}

/* CONTACT + FOOTER */

.contact-section {
    padding: 65px 0;
    background: #f0f1f3;
    color: #17181b;
}

.contact-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
}

.contact-inner h2 {
    margin-top: 12px;
    font-size: 48px;
    color: #17181b;
}

.contact-inner > p {
    max-width: 270px;
    color: #70737a;
    font-size: 12px;
    line-height: 1.8;
}

.site-footer {
    margin-top: 0;
    padding: 22px 0;
    background: #0b0c0f;
    color: #9b9da3;
    border-top: 1px solid var(--line);
}

.footer-inner {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1px;
}

.site-footer a {
    color: #fff;
}

/* GENERAL SELECTOR / SEARCH */

.page-container {
    max-width: 1200px;
    margin: auto;
    padding: 45px 22px;
}

.selector-grid {
    display: grid;
    grid-template-columns: repeat(4,minmax(0,1fr));
    gap: 20px;
}

.selector-card {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 210px;
    padding: 18px;
    background: var(--card);
    border: 1px solid #383c46;
    border-radius: 16px;
    color: #fff;
    cursor: pointer;
    text-align: center;
    transition: .25s ease;
}

.selector-card:hover {
    border-color: var(--red);
    background: #292c35;
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0,0,0,.3);
}

.selector-card img {
    width: 100%;
    height: 125px;
    object-fit: contain;
    margin-bottom: 12px;
}

.selector-card h3 {
    font-size: 16px;
    font-weight: 700;
}

.selector-card p {
    color: var(--muted);
    font-size: 12px;
    margin-top: 5px;
}

.selector-card.selected {
    border: 2px solid var(--red);
    background: rgba(227,27,35,.12);
}

.selector-progress span {
    padding: 8px 16px;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--muted);
    font-size: 12px;
}

.selector-progress span.active {
    color: #fff;
    background: var(--red);
    border-color: var(--red);
}

.search-box {
    display: block;
    width: 100%;
    max-width: 500px;
    margin: 0 auto 25px;
    padding: 14px 18px;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 10px;
    color: #fff;
    outline: none;
}

.search-box:focus {
    border-color: var(--red);
}

.primary-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    border: 1px solid var(--red);
    border-radius: 8px;
    background: var(--red);
    color: #fff;
    font-weight: 700;
    cursor: pointer;
    transition: .2s ease;
}

.primary-btn:hover {
    background: var(--red-dark);
}

/* PARTS */

.parts-grid {
    display: grid;
    grid-template-columns: repeat(3,minmax(0,1fr));
    gap: 18px;
}

.part-card {
    padding: 18px;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 12px;
}

.part-card h3 {
    margin-bottom: 8px;
}

.part-card p {
    color: var(--muted);
    font-size: 13px;
}

.part-price {
    margin: 12px 0;
    color: #fff;
    font-weight: 700;
}

/* BRAND / TYPE / MODEL / VARIANT SELECTOR */

#brandGrid,
#typeGrid,
#modelGrid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 18px;
    margin-top: 22px;
}

.brand-card,
.type-card,
.model-card,
.variant-card {
    width: 100%;
    min-height: 125px;
    padding: 22px 16px;
    border: 1px solid rgba(255,255,255,.13);
    border-radius: 14px;
    background: #191b20;
    color: #fff;
    text-align: center;
    cursor: pointer;
    transition: .25s ease;
}

.brand-card:hover,
.type-card:hover,
.model-card:hover,
.variant-card:hover {
    border-color: var(--red);
    transform: translateY(-4px);
    box-shadow: 0 8px 22px rgba(227,27,35,.15);
}

.brand-card strong,
.type-card strong,
.model-card strong,
.variant-card strong {
    display: block;
    font-size: 19px;
    margin-bottom: 8px;
}

.brand-card small,
.type-card small,
.model-card small,
.variant-card small {
    color: #a7a9ae;
    font-size: 13px;
}

.selector-icon {
    font-size: 32px;
    margin-bottom: 12px;
}

#brandSearch {
    width: 100%;
}

#variantList {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 15px;
    margin-top: 20px;
}

.selector-empty {
    grid-column: 1 / -1;
    padding: 22px;
    background: #191b20;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 12px;
    color: #a7a9ae;
    text-align: center;
}

.brand-card:focus-visible,
.type-card:focus-visible,
.model-card:focus-visible,
.variant-card:focus-visible {
    outline: 2px solid #e31b23;
    outline-offset: 3px;
}

/* BRAND LOGO IMAGE */

.brand-image {
    width: 100%;
    height: 100px;
    object-fit: contain;
    display: block;
    margin: 0 auto 12px;
}

.brand-card {
    min-height: 165px;
}

.brand-card strong {
    display: block;
    color: var(--white);
    font-size: 17px;
    margin-bottom: 8px;
}

.brand-card small {
    display: block;
    color: var(--muted);
    font-size: 12px;
}

/* RESPONSIVE */

@media (max-width: 900px) {
    .hero-grid {
        grid-template-columns: 1fr;
        gap: 30px;
    }

    .hero-copy {
        max-width: 720px;
    }

    .hero-visual {
        min-height: 350px;
    }

    .hero-logo {
        max-height: 330px;
    }

    .finder-layout {
        grid-template-columns: 1fr;
        gap: 30px;
    }

    .finder-intro {
        position: static;
    }

    .finder-intro > p,
    .finder-note {
        max-width: 650px;
    }

    .category-grid {
        grid-template-columns: repeat(2,1fr);
    }

    .brand-choice-grid {
        grid-template-columns: repeat(3,minmax(0,1fr));
    }

    .bike-model-grid {
        grid-template-columns: repeat(2,1fr);
    }

    .selector-grid {
        grid-template-columns: repeat(3,minmax(0,1fr));
    }

    .navbar {
        flex-wrap: wrap;
    }

    .local-seo-points {
        grid-template-columns: repeat(2,1fr);
    }

    .page-grid,
    .variant-list {
        grid-template-columns: repeat(2,minmax(0,1fr));
    }
}

@media (max-width: 650px) {
    .container {
        width: 88%;
    }

    .navbar {
        min-height: 70px;
        flex-wrap: nowrap;
    }

    .brand img {
        width: 48px;
        height: 48px;
    }

    .brand {
        font-size: 22px;
    }

    .menu-toggle {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        padding: 15px 6%;
        background: #111216;
        border-top: 1px solid #333;
        flex-direction: column;
        align-items: stretch;
        gap: 5px;
    }

    .nav-links.open {
        display: flex;
    }

    .nav-links a {
        justify-content: flex-start;
        padding: 12px 14px;
        border: 1px solid rgba(255,255,255,.08);
    }

    .hero {
        padding: 58px 0 50px;
    }

    .hero h1 {
        font-size: 56px;
    }

    .hero-text {
        font-size: 12px;
    }

    .hero-highlights {
        flex-direction: column;
        gap: 12px;
    }

    .hero-visual {
        min-height: 280px;
    }

    .hero-visual:before {
        width: 250px;
        height: 250px;
    }

    .visual-orbit {
        width: 290px;
        height: 290px;
    }

    .hero-logo {
        max-height: 250px;
    }

    .visual-caption {
        right: 0;
        bottom: -5px;
    }

    .category-section {
        padding: 55px 0;
    }

    .section-heading h2 {
        font-size: 43px;
    }

    .category-grid {
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }

    .category-card {
        min-height: 175px;
        padding: 17px 14px;
    }

    .category-card h3 {
        font-size: 22px;
    }

    .category-card p {
        font-size: 11px;
    }

    .finder-section {
        padding: 60px 0;
    }

    .finder-intro h2 {
        font-size: 53px;
    }

    .finder-card {
        padding: 22px 16px;
    }

    .form-grid {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .field-wide {
        grid-column: auto;
    }

    .field select,
    .field input,
    .amount-box {
        height: 52px;
        font-size: 14px;
    }

    .contact-inner {
        align-items: flex-start;
        flex-direction: column;
    }

    .contact-inner h2 {
        font-size: 42px;
    }

    .footer-inner {
        flex-direction: column;
        gap: 9px;
    }

    .bike-selector-section {
        padding: 55px 0;
    }

    .selector-panel {
        padding: 20px 15px;
    }

    .selector-progress {
        gap: 6px;
    }

    .selector-step {
        flex-direction: column;
        gap: 3px;
        font-size: 10px;
    }

    .selector-step b {
        font-size: 8px;
    }

    .selector-line {
        width: 18px;
    }

    .brand-choice-grid {
        grid-template-columns: repeat(2,minmax(0,1fr));
    }

    .bike-type-grid {
        grid-template-columns: 1fr;
    }

    .bike-model-grid {
        grid-template-columns: 1fr 1fr;
        gap: 9px;
    }

    .bike-model-card img {
        height: 95px;
    }

    .bike-model-card .model-card-info {
        padding: 10px;
    }

    .bike-model-card strong {
        font-size: 11px;
    }

    .bike-model-card small {
        font-size: 9px;
    }

    .parts-category-choices {
        grid-template-columns: repeat(2,1fr);
    }

    .selector-stage-head {
        align-items: flex-start;
        flex-direction: column;
    }

    .selector-catalogue-note {
        font-size: 11px;
        text-align: left;
    }

    .gateway-section {
        padding: 45px 0;
    }

    .gateway-grid {
        align-items: flex-start;
        flex-direction: column;
    }

    .page-shell {
        padding: 42px 0 55px;
    }

    .page-panel {
        padding: 17px 13px;
    }

    .page-grid,
    .variant-list,
    .form-stack {
        grid-template-columns: 1fr;
    }

    .form-field.wide {
        grid-column: auto;
    }

    .page-container {
        padding: 30px 14px;
    }

    .selector-grid {
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 12px;
    }

    .selector-card {
        min-height: 165px;
        padding: 12px;
    }

    .selector-card img {
        height: 95px;
    }

    .parts-grid {
        grid-template-columns: 1fr;
    }

    .cart-panel {
        padding: 14px;
    }

    .cart-row {
        grid-template-columns: minmax(0,1fr) auto;
        gap: 8px;
    }

    .cart-row-price {
        grid-column: 1;
    }

    .remove-item {
        grid-column: 2;
        grid-row: 1 / span 2;
    }

    .bike-type-image-grid {
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 12px;
    }

    .bike-type-image-card img {
        height: 155px;
    }

    .local-seo-section {
        padding: 52px 0;
    }

    .local-seo-inner > p {
        font-size: 13px;
    }

    .local-seo-points {
        grid-template-columns: 1fr;
    }

    .delivery-highlight {
        display: inline-block;
        width: fit-content;
    }

    #brandGrid,
    #typeGrid,
    #modelGrid,
    #variantList {
        grid-template-columns: repeat(2, minmax(0,1fr));
        gap: 11px;
    }

    .brand-card,
    .type-card,
    .model-card,
    .variant-card {
        padding: 18px 10px;
        min-height: 110px;
    }

    .brand-card strong,
    .type-card strong,
    .model-card strong,
    .variant-card strong {
        font-size: 16px;
    }

    .brand-image {
        height: 80px;
    }

    .brand-card {
        min-height: 140px;
    }
}

@media (max-width: 450px) {
    .bike-type-image-grid {
        grid-template-columns: 1fr;
    }

    .bike-type-image-card img {
        height: 200px;
    }
}

@media (max-width: 360px) {
    .selector-grid {
        grid-template-columns: 1fr;
    }
}

/* =========================================
   SPARE KING - SPARE PARTS & CART UPDATE
========================================= */

#partsCategories {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
}

#partsCategories .choice-card {
    min-height: 105px;
    padding: 16px 20px;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 15px;
    text-align: left;
}

#partsCategories .choice-card .mark {
    flex-shrink: 0;
}

#partsCategories .choice-card strong {
    flex: 1;
}

#partsCategories .choice-card.active {
    border-color: var(--red);
    background: rgba(227, 27, 35, .12);
}

/* SELECTED CATEGORY ACCORDION */

.selected-parts-section {
    margin-top: 35px;
}

.selected-parts-heading {
    padding-top: 20px;
    border-top: 1px solid var(--line);
}

.parts-category-group {
    margin-top: 14px;
    border: 1px solid var(--line);
    border-radius: 10px;
    overflow: hidden;
    background: var(--panel);
}

.selected-category-heading {
    width: 100%;
    min-height: 58px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 15px 18px;
    border: 0;
    background: #22252d;
    color: var(--white);
    text-align: left;
    font: 700 15px 'Inter', sans-serif;
    cursor: pointer;
    transition: .2s ease;
}

.selected-category-heading:hover,
.selected-category-heading:focus-visible {
    background: #302328;
    outline: none;
}

.selected-category-heading::after {
    content: "+";
    color: var(--red);
    font-size: 24px;
    font-weight: 700;
}

.parts-category-group.open .selected-category-heading::after {
    content: "−";
}

.selected-category-heading small {
    margin-left: auto;
    color: var(--muted);
    font-size: 11px;
}

.parts-category-content[hidden] {
    display: none;
}

.parts-category-content {
    padding: 16px;
    background: #17191f;
}

/* PRODUCT CARDS */

.parts-product-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
}

.part-select-card {
    min-width: 0;
    padding: 18px;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 12px;
    transition: border-color .2s ease;
}

.part-select-card:has(.part-checkbox:checked) {
    border-color: var(--red);
    background: #292126;
}

.part-select-name {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    margin-bottom: 16px;
    cursor: pointer;
}

.part-select-name input {
    width: 19px;
    height: 19px;
    flex-shrink: 0;
    accent-color: var(--red);
    cursor: pointer;
}

.part-select-name strong {
    color: var(--white);
    font-size: 15px;
    line-height: 1.5;
}

.part-select-fields {
    display: grid;
    grid-template-columns: 1fr 100px;
    gap: 12px;
}

.part-select-fields label {
    display: flex;
    flex-direction: column;
    gap: 7px;
}

.part-select-fields label span {
    color: var(--muted);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
}

.part-select-fields select,
.part-select-fields input {
    width: 100%;
    min-width: 0;
    height: 40px;
    padding: 8px;
    color: var(--white);
    background: var(--black);
    border: 1px solid var(--line);
    border-radius: 6px;
}

.part-select-fields select option {
    background: var(--panel);
    color: var(--white);
}

.part-price-note {
    display: block;
    margin-top: 14px;
    color: var(--muted);
    font-size: 11px;
}

.parts-action-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 22px;
}

.parts-action-row button {
    min-height: 48px;
}

#partsResult > .empty-result {
    margin-top: 15px;
}

/* CART UPDATE */

.cart-panel {
    margin-top: 30px;
    padding: 22px;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 12px;
}

.cart-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
}

.cart-heading h2 {
    color: var(--white);
    font-size: 21px;
}

.cart-heading span {
    padding: 6px 12px;
    color: var(--white);
    background: var(--red);
    border-radius: 20px;
    font-weight: 700;
}

.cart-items {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.cart-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 15px;
    background: var(--black);
    border: 1px solid var(--line);
    border-radius: 9px;
}

.cart-row-name {
    flex: 1;
    min-width: 0;
}

.cart-row-name strong {
    color: var(--white);
}

.cart-row-name p,
.cart-row-name small {
    display: block;
    margin-top: 5px;
    color: var(--muted);
    font-size: 12px;
}

.cart-quantity {
    display: flex;
    align-items: center;
    gap: 8px;
}

.cart-quantity input {
    width: 65px;
    height: 36px;
    padding: 6px;
    color: var(--white);
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 5px;
}

.remove-item {
    padding: 8px 12px;
    color: white;
    background: var(--red-dark);
    border: 0;
    border-radius: 5px;
    cursor: pointer;
}

.empty-cart {
    padding: 18px;
    color: var(--muted);
    text-align: center;
}

#continueToEnquiry {
    margin-top: 20px;
}

.enquiry-cart-summary {
    margin-bottom: 25px;
    padding: 20px;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 12px;
}

.enquiry-cart-summary h2 {
    margin-bottom: 15px;
    color: var(--white);
    font-size: 20px;
}

/* SPARE PARTS TABLE */

.parts-table-wrap {
    width: 100%;
    overflow-x: auto;
    margin-top: 15px;
    border: 1px solid var(--line);
    border-radius: 10px;
}

.parts-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 650px;
    background: var(--panel);
    color: var(--white);
}

.parts-table th,
.parts-table td {
    padding: 12px 14px;
    text-align: left;
    border-bottom: 1px solid var(--line);
    font-size: 13px;
}

.parts-table th {
    background: var(--black);
    color: var(--white);
    font-weight: 700;
    white-space: nowrap;
}

.parts-table td small {
    display: block;
    margin-top: 4px;
    color: var(--muted);
    font-size: 11px;
}

.parts-table td input[type="number"] {
    width: 65px;
    padding: 7px;
    border: 1px solid var(--line);
    border-radius: 5px;
    background: var(--black);
    color: var(--white);
}

.parts-table tbody tr:last-child td {
    border-bottom: none;
}

.parts-table tbody tr:hover {
    background: rgba(255,255,255,.035);
}

.parts-table .remove-item {
    padding: 7px 10px;
    border: 1px solid var(--red);
    border-radius: 5px;
    background: transparent;
    color: var(--white);
    cursor: pointer;
    white-space: nowrap;
}

.parts-table .remove-item:hover {
    background: var(--red);
}

.enquiry-cart-summary {
    margin-top: 20px;
}

/* RESPONSIVE SPARE PARTS */

@media (max-width: 900px) {
    #partsCategories {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .parts-product-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {
    #partsCategories {
        grid-template-columns: 1fr;
    }

    #partsCategories .choice-card {
        min-height: 80px;
    }

    .selected-category-heading {
        min-height: 54px;
        padding: 13px 14px;
        font-size: 13px;
    }

    .parts-category-content {
        padding: 12px;
    }

    .part-select-card {
        padding: 14px;
    }

    .part-select-fields {
        grid-template-columns: minmax(0, 1fr) 85px;
    }

    .parts-action-row button {
        width: 100%;
    }

    .cart-row {
        flex-wrap: wrap;
    }

    .cart-row-name {
        flex-basis: 100%;
    }

    .cart-panel {
        padding: 14px;
    }
}

/* =========================================
   SPARE KING - NEW BIKE SELECTOR CARD FIX
========================================= */

/* Brand, Bike Type, Bike Model cards */
#brandGrid .choice-card,
#typeGrid .choice-card,
#modelGrid .choice-card {
    width: 100%;
    min-height: 190px;
    padding: 14px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;

    text-align: center;
    color: var(--white);
    background: var(--panel);

    border: 1px solid var(--line);
    border-radius: 14px;

    cursor: pointer;
    transition: .25s ease;
}

/* Hover effect */
#brandGrid .choice-card:hover,
#typeGrid .choice-card:hover,
#modelGrid .choice-card:hover {
    border-color: var(--red);
    transform: translateY(-4px);
    box-shadow: 0 8px 22px rgba(227,27,35,.15);
}

/* Card images */
#brandGrid .choice-card img,
#typeGrid .choice-card img,
#modelGrid .choice-card img {
    display: block;
    width: 100%;
    height: 125px;
    object-fit: contain;
    border-radius: 8px;
}

/* Card titles */
#brandGrid .choice-card strong,
#typeGrid .choice-card strong,
#modelGrid .choice-card strong {
    display: block;
    color: var(--white);
    font-size: 16px;
    line-height: 1.35;
}

/* Card descriptions */
#brandGrid .choice-card small,
#typeGrid .choice-card small,
#modelGrid .choice-card small {
    display: block;
    color: var(--muted);
    font-size: 12px;
}

/* Keyboard focus */
#brandGrid .choice-card:focus-visible,
#typeGrid .choice-card:focus-visible,
#modelGrid .choice-card:focus-visible {
    outline: 2px solid var(--red);
    outline-offset: 3px;
}

/* Mobile responsive */
@media (max-width: 650px) {
    #brandGrid .choice-card,
    #typeGrid .choice-card,
    #modelGrid .choice-card {
        min-height: 155px;
        padding: 10px;
    }

    #brandGrid .choice-card img,
    #typeGrid .choice-card img,
    #modelGrid .choice-card img {
        height: 90px;
    }

    #brandGrid .choice-card strong,
    #typeGrid .choice-card strong,
    #modelGrid .choice-card strong {
        font-size: 14px;
    }
}


/* =====================================================
   SPARE PARTS LIST - PROFESSIONAL TABLE
   Added without removing or changing existing styles.
   JavaScript will render these exact class names.
===================================================== */

.cart-items {
    width: 100%;
    min-width: 0;
}

.parts-list-table-wrap {
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    margin-top: 14px;
    border: 1px solid #343b46;
    border-radius: 8px;
    background: #171b22;
    -webkit-overflow-scrolling: touch;
}

.parts-list-table {
    width: 100%;
    min-width: 920px;
    border-collapse: collapse;
    table-layout: auto;
    color: #f4f5f7;
}

.parts-list-table thead {
    background: #252b35;
}

.parts-list-table th {
    padding: 15px 13px;
    border-bottom: 2px solid var(--red);
    color: #ffffff;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: .55px;
    line-height: 1.4;
    text-align: left;
    text-transform: uppercase;
    white-space: nowrap;
}

.parts-list-table td {
    padding: 14px 13px;
    border-bottom: 1px solid #343b46;
    color: #e5e8ed;
    font-size: 12px;
    line-height: 1.55;
    text-align: left;
    vertical-align: middle;
}

.parts-list-table tbody tr:last-child td {
    border-bottom: 0;
}

.parts-list-table tbody tr:hover {
    background: rgba(255,255,255,.035);
}

.parts-list-table .parts-serial {
    width: 65px;
    color: #ff7379;
    font-weight: 800;
    text-align: center;
}

.parts-list-table .parts-brand {
    min-width: 105px;
    color: #ffffff;
    font-weight: 800;
    white-space: nowrap;
}

.parts-list-table .parts-description {
    min-width: 190px;
}

.parts-list-table .parts-description strong,
.parts-list-table .parts-description small {
    display: block;
}

.parts-list-table .parts-description strong {
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
}

.parts-list-table .parts-description small {
    margin-top: 4px;
    color: #aeb6c2;
    font-size: 10px;
}

.parts-list-table .parts-number {
    min-width: 135px;
    color: #f0c36b;
    font-family: 'Inter', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
}

.parts-list-table .parts-rate {
    min-width: 115px;
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
    white-space: nowrap;
}

.parts-list-table .parts-qty-cell {
    min-width: 95px;
}

.parts-list-table .parts-qty-input {
    display: block;
    width: 70px;
    height: 36px;
    padding: 5px 8px;
    border: 1px solid #46505e;
    border-radius: 5px;
    outline: none;
    background: #10141a;
    color: #ffffff;
    font: 700 12px 'Inter', Arial, sans-serif;
    text-align: center;
    color-scheme: dark;
}

.parts-list-table .parts-qty-input:focus {
    border-color: var(--red);
    box-shadow: 0 0 0 3px rgba(227,27,35,.15);
}

.parts-list-table .parts-action-cell {
    min-width: 90px;
}

.parts-list-table .parts-remove-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 34px;
    padding: 7px 11px;
    border: 1px solid rgba(227,27,35,.4);
    border-radius: 5px;
    background: #482027;
    color: #ff858b;
    font-size: 10px;
    font-weight: 800;
    white-space: nowrap;
    cursor: pointer;
    transition: background .2s ease, color .2s ease, border-color .2s ease;
}

.parts-list-table .parts-remove-btn:hover,
.parts-list-table .parts-remove-btn:focus-visible {
    border-color: var(--red);
    background: var(--red);
    color: #ffffff;
    outline: none;
}

@media (max-width: 700px) {
    .cart-panel {
        padding: 14px;
    }

    .parts-list-table-wrap {
        margin-right: -2px;
    }

    .parts-list-table {
        min-width: 880px;
    }

    .parts-list-table th,
    .parts-list-table td {
        padding: 12px 10px;
    }
}

/* =========================================
   SELECTED PARTS LIST - TOP SECTION ONLY
========================================= */

.selected-parts-section {
    width: 100%;
    min-width: 0;
}

.selected-parts-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
}

#partsResult {
    width: 100%;
    min-width: 0;
}

.parts-search-area {
    width: 100%;
    margin: 18px 0;
}

.parts-search-area input {
    width: 100%;
    min-height: 46px;
    padding: 12px 15px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    color: var(--white);
    font: inherit;
    outline: none;
}

.parts-search-area input:focus {
    border-color: var(--red);
}

.engine-type-selector {
    width: 100%;
    margin: 18px 0;
}

.engine-type-selector h3 {
    margin-bottom: 12px;
}

.engine-type-options {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.engine-type-btn {
    padding: 12px 22px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    color: var(--white);
    cursor: pointer;
    font: inherit;
}

.engine-type-btn.active {
    background: var(--red);
    border-color: var(--red);
    color: #fff;
}

.parts-selection-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    width: 100%;
}

.parts-selection-grid .part-check-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    width: 100%;
    min-width: 0;
    padding: 15px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
}

.part-check-info {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
}

.part-check-info strong {
    overflow-wrap: anywhere;
}

.parts-selection-grid .part-price {
    color: var(--muted);
    font-size: 13px;
}

.parts-selection-grid .part-quantity {
    width: 75px;
    min-height: 36px;
    padding: 6px;
}

@media (max-width: 650px) {
    .parts-selection-grid {
        grid-template-columns: 1fr;
    }

    .selected-parts-heading {
        align-items: flex-start;
    }
}

/* SHOP LOCATION */

.shop-location {
    margin-top: 30px;
    padding-top: 24px;
    border-top: 1px solid var(--line);
}

.shop-address {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.7;
    margin: 12px 0 18px;
}

.map-container {
    width: 100%;
    height: 350px;
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid var(--line);
    margin-bottom: 18px;
}

.map-container iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
}

.shop-location .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
}

@media (max-width: 600px) {
    .map-container {
        height: 280px;
    }

    .shop-location .btn {
        width: 100%;
    }
}
