"use strict";

const STORAGE_KEY = "skill-shop-state-v1";
const INITIAL_CREDITS = 500;
const PRODUCTION_RATE = 20;
const CATALOGUE = [
  { id: "flexbox-grid", name: "CSS Flexbox & Grid", category: "Front-end", price: 100, description: "Composez des interfaces nettes et adaptatives, sans perdre le fil." },
  { id: "javascript", name: "JavaScript Vanilla", category: "Développement", price: 200, description: "Donnez vie à vos pages avec la logique du JavaScript natif." },
  { id: "accessibilite", name: "Accessibilité web", category: "Qualité web", price: 150, description: "Créez des expériences utilisables par tout le monde." },
  { id: "git", name: "Git & GitHub", category: "Workflow", price: 120, description: "Suivez vos changements et collaborez sereinement." },
  { id: "responsive", name: "Design responsive", category: "Front-end", price: 130, description: "Adaptez chaque interface à tous les écrans." },
  { id: "ux", name: "Fondamentaux UX", category: "Design", price: 180, description: "Concevez des parcours clairs, utiles et agréables." },
  { id: "api", name: "API & Fetch", category: "Développement", price: 170, description: "Connectez vos projets aux services et données du web." },
  { id: "seo", name: "SEO technique", category: "Visibilité", price: 140, description: "Rendez votre contenu plus compréhensible pour les moteurs." },
  { id: "performance", name: "Performance web", category: "Qualité web", price: 160, description: "Accélérez le chargement et soignez l'expérience." },
  { id: "typescript", name: "TypeScript essentiel", category: "Développement", price: 220, description: "Renforcez la fiabilité de vos applications JavaScript." }
];

const elements = {
  credits: document.querySelector("#credits"),
  navCredits: document.querySelector("#nav-credits"),
  acquiredCount: document.querySelector("#acquired-count"),
  acquiredUnit: document.querySelector("#acquired-unit"),
  acquiredTotal: document.querySelector("#acquired-total"),
  acquiredSuffix: document.querySelector("#acquired-suffix"),
  cartCount: document.querySelector("#cart-count"),
  cartUnit: document.querySelector("#cart-unit"),
  catalogueCount: document.querySelector("#catalogue-count"),
  skillGrid: document.querySelector("#skill-grid"),
  cartList: document.querySelector("#cart-list"),
  cartEmpty: document.querySelector("#cart-empty"),
  cartTotal: document.querySelector("#cart-total"),
  buyButton: document.querySelector("#buy-button"),
  clearCart: document.querySelector("#clear-cart"),
  acquiredGrid: document.querySelector("#acquired-grid"),
  acquiredEmpty: document.querySelector("#acquired-empty"),
  productionForm: document.querySelector("#production-form"),
  productionButton: document.querySelector("#production-button"),
  productionResult: document.querySelector("#production-result"),
  announcements: document.querySelector("#announcements"),
  cartPanel: document.querySelector("#panier")
};

function isValidIdList(value) {
  return Array.isArray(value) &&
    value.every((id) => typeof id === "string" && CATALOGUE.some((skill) => skill.id === id));
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { credits: INITIAL_CREDITS, cart: [], acquired: [] };
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" ||
      !Number.isSafeInteger(parsed.credits) || parsed.credits < 0 ||
      !isValidIdList(parsed.cart) || !isValidIdList(parsed.acquired)) {
      throw new Error("État enregistré invalide.");
    }
    const acquired = [...new Set(parsed.acquired)];
    const cart = [...new Set(parsed.cart)].filter((id) => !acquired.includes(id));
    return { credits: parsed.credits, cart, acquired };
  } catch (error) {
    console.error("Impossible de restaurer l'état Skill Shop :", error);
    return { credits: INITIAL_CREDITS, cart: [], acquired: [], restoreError: true };
  }
}

let state = loadState();
let persistenceWarning = "";

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      credits: state.credits,
      cart: state.cart,
      acquired: state.acquired
    }));
    persistenceWarning = "";
    return true;
  } catch (error) {
    console.error("Impossible de sauvegarder l'état Skill Shop :", error);
    persistenceWarning = " La sauvegarde locale a échoué ; vérifiez les paramètres de stockage de votre navigateur.";
    return false;
  }
}

function announce(message) {
  elements.announcements.textContent = "";
  window.requestAnimationFrame(() => { elements.announcements.textContent = message + persistenceWarning; });
}

function renderCatalogue() {
  elements.skillGrid.replaceChildren();
  elements.catalogueCount.textContent = String(CATALOGUE.length);

  CATALOGUE.forEach((skill, index) => {
    const acquired = state.acquired.includes(skill.id);
    const inCart = state.cart.includes(skill.id);
    const card = document.createElement("article");
    card.className = "skill-card";
    if (acquired) card.classList.add("skill-card--acquired");
    if (inCart) card.classList.add("skill-card--in-cart");
    card.addEventListener("pointerenter", () => card.classList.add("skill-card--hovered"));
    card.addEventListener("pointerleave", () => card.classList.remove("skill-card--hovered"));

    const top = document.createElement("div");
    top.className = "skill-card__header";
    const icon = document.createElement("span");
    icon.className = "skill-card__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = skill.name.charAt(0);
    const category = document.createElement("span");
    category.className = "skill-card__category";
    category.textContent = skill.category;
    top.append(icon, category);

    const title = document.createElement("h3");
    title.textContent = skill.name;
    const description = document.createElement("p");
    description.textContent = skill.description;
    const bottom = document.createElement("div");
    bottom.className = "skill-card__footer";
    const price = document.createElement("span");
    price.className = "skill-card__price";
    price.append(document.createTextNode(String(skill.price) + " "));
    const unit = document.createElement("small");
    unit.textContent = "crédits";
    price.append(unit);
    const button = document.createElement("action-button");
    button.type = "action-button";
    button.className = "skill-card__add-button";
    button.textContent = acquired ? "Acquise ✓" : inCart ? "Dans le panier ✓" : "Ajouter +";
    button.disabled = acquired || inCart;
    button.setAttribute("aria-label", acquired
      ? skill.name + " : déjà acquise"
      : inCart ? skill.name + " : déjà dans le panier" : "Ajouter " + skill.name + " au panier");
    button.addEventListener("click", () => {
      state.cart.push(skill.id);
      saveState();
      render();
      const renderedButton = elements.skillGrid.children[index].querySelector(".skill-card__add-button");
      renderedButton.classList.add("skill-card__add-button--added");
      announce(skill.name + " ajouté au panier.");
    });
    bottom.append(price, button);
    card.append(top, title, description, bottom);
    elements.skillGrid.append(card);
  });
}

function renderCart() {
  elements.cartList.replaceChildren();
  const skills = state.cart.map((id) => CATALOGUE.find((skill) => skill.id === id));
  const total = skills.reduce((sum, skill) => sum + skill.price, 0);
  elements.cartCount.textContent = String(skills.length);
  elements.cartUnit.textContent = skills.length === 1 ? "article" : "articles";
  elements.cartTotal.textContent = String(total);
  elements.cartEmpty.classList.toggle("utility--hidden", skills.length > 0);
  elements.buyButton.disabled = skills.length === 0;
  elements.clearCart.disabled = skills.length === 0;

  skills.forEach((skill) => {
    const item = document.createElement("li");
    item.className = "cart-panel__item";
    const name = document.createElement("span");
    name.className = "cart-panel__item-name";
    name.textContent = skill.name;
    const price = document.createElement("span");
    price.className = "cart-panel__item-price";
    price.textContent = skill.price + " crédits";
    item.append(name, price);
    elements.cartList.append(item);
  });
}

function renderAcquired() {
  elements.acquiredGrid.replaceChildren();
  elements.acquiredCount.textContent = String(state.acquired.length);
  elements.acquiredUnit.textContent = state.acquired.length === 1 ? "compétence" : "compétences";
  elements.acquiredTotal.textContent = String(state.acquired.length);
  elements.acquiredSuffix.textContent = state.acquired.length === 1 ? " acquise" : " acquises";
  elements.acquiredEmpty.classList.toggle("utility--hidden", state.acquired.length > 0);

  state.acquired.forEach((id) => {
    const skill = CATALOGUE.find((item) => item.id === id);
    if (!skill) return;
    const card = document.createElement("article");
    card.className = "acquired-card";
    const check = document.createElement("span");
    check.className = "acquired-card__check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = skill.name;
    const category = document.createElement("span");
    category.textContent = skill.category;
    content.append(title, category);
    card.append(check, content);
    elements.acquiredGrid.append(card);
  });
}

function render() {
  elements.credits.textContent = String(state.credits);
  elements.navCredits.textContent = String(state.credits);
  renderCatalogue();
  renderCart();
  renderAcquired();
}

elements.clearCart.addEventListener("click", () => {
  if (state.cart.length === 0) return;
  state.cart = [];
  saveState();
  render();
  announce("Le panier a été vidé.");
});

elements.buyButton.addEventListener("click", () => {
  if (state.cart.length === 0) return;
  const purchasedCount = state.cart.length;
  const total = state.cart.reduce((sum, id) => {
    const skill = CATALOGUE.find((item) => item.id === id);
    return sum + (skill ? skill.price : 0);
  }, 0);
  if (state.credits < total) {
    announce("Solde insuffisant : il manque " + (total - state.credits) + " crédits pour valider cet achat.");
    elements.buyButton.classList.add("cart-panel__checkout--confirmed");
    window.setTimeout(() => elements.buyButton.classList.remove("cart-panel__checkout--confirmed"), 600);
    return;
  }

  state.credits -= total;
  state.acquired = [...state.acquired, ...state.cart];
  state.cart = [];
  saveState();
  render();
  elements.buyButton.classList.add("cart-panel__checkout--confirmed");
  window.setTimeout(() => elements.buyButton.classList.remove("cart-panel__checkout--confirmed"), 600);
  announce("Achat validé : " + purchasedCount + (purchasedCount === 1 ? " compétence acquise." : " compétences acquises."));
});

elements.productionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = elements.productionForm.elements.hours;
  const hours = Number(input.value);
  if (!Number.isFinite(hours) || hours < 0.5 || hours > 24 || Math.round(hours * 2) !== hours * 2) {
    elements.productionResult.textContent = "Saisissez un temps valide, entre 0,5 et 24 heures, par demi-heure.";
    elements.productionResult.classList.add("production-form__result--error");
    input.focus();
    return;
  }

  const earned = hours * PRODUCTION_RATE;
  if (!Number.isSafeInteger(state.credits + earned)) {
    elements.productionResult.textContent = "Ce gain dépasserait la limite de crédits autorisée.";
    elements.productionResult.classList.add("production-form__result--error");
    return;
  }

  state.credits += earned;
  saveState();
  render();
  elements.productionResult.classList.remove("production-form__result--error");
  elements.productionResult.textContent = "+" + earned + " crédits ajoutés à votre portefeuille.";
  elements.productionButton.disabled = true;
  elements.productionButton.textContent = "Production lancée…";
  window.setTimeout(() => {
    elements.productionButton.disabled = false;
    elements.productionButton.innerHTML = 'Lancer la production <span aria-hidden="true">↗</span>';
  }, 3000);
  announce("Production terminée : " + earned + " crédits ajoutés.");
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const target = event.target;
  if (target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName))) return;
  if (event.key.toLowerCase() === "c") {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveState();
    render();
    announce("Le panier a été vidé avec le raccourci clavier.");
  } else if (event.key.toLowerCase() === "p") {
    const hidden = elements.cartPanel.classList.toggle("utility--hidden");
    announce(hidden ? "Le panier est masqué. Appuyez sur P pour le réafficher." : "Le panier est affiché.");
  }
});

if (state.restoreError) {
  elements.announcements.textContent = "Les données enregistrées étaient illisibles. Un portefeuille neuf a été initialisé.";
}
render();
