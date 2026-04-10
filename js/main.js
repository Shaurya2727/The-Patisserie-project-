const menuItems = [
  {
    name: "Rich Chocolate",
    category: "cakes",
    price: "500 Rs",
    description: "A decadent celebration cake with rich cocoa flavor and a polished finish.",
    image: "assets/Rich Chocolate.webp",
    featuredImage: "assets/Rich Chocolate(1).webp",
    badge: "Celebration Pick"
  },
  {
    name: "Classic Vanilla",
    category: "cakes",
    price: "450 Rs",
    description: "Soft vanilla layers with timeless appeal for birthdays and everyday occasions.",
    image: "assets/Classic Vanilla.webp",
    featuredImage: "assets/Classic Vanilla.webp",
    badge: "Classic Favorite"
  },
  {
    name: "Fresh Lemon",
    category: "cakes",
    price: "500 Rs",
    description: "Bright citrus notes and a clean finish for a lighter, refreshing cake option.",
    image: "assets/Fresh Lemon.webp",
    featuredImage: "assets/Fresh Lemon(1).webp",
    badge: "Fresh & Zesty"
  },
  {
    name: "Coffee & Walnut",
    category: "cakes",
    price: "600 Rs",
    description: "A warm, nutty bake with coffee depth and a refined, comforting profile.",
    image: "assets/Coffee & Walnut.webp",
    featuredImage: "assets/Coffee & Walnut.webp",
    badge: "House Specialty"
  },
  {
    name: "Red Velvet",
    category: "cakes",
    price: "600 Rs",
    description: "A celebration-ready red velvet cake with a smooth, premium look.",
    image: "assets/Red Velvet.webp",
    featuredImage: "assets/Red Velvet.webp",
    badge: "Occasion Ready"
  },
  {
    name: "Fudgy Brownies",
    category: "confectionery",
    price: "70 Rs/piece",
    description: "Dense, indulgent brownies that are easy to share and hard to forget.",
    image: "assets/Fudgy Brownies.webp",
    featuredImage: "assets/Fudgy Brownies.webp",
    badge: "Crowd Pleaser"
  },
  {
    name: "Chocolate Chip Cookies",
    category: "confectionery",
    price: "70 Rs/piece",
    description: "Golden cookies loaded with chocolate chips for comfort in every bite.",
    image: "assets/Chocolate Chip Cookies.webp",
    featuredImage: "assets/Chocolate Chip Cookies(1).webp",
    badge: "Bestseller"
  },
  {
    name: "Butter Cookies",
    category: "confectionery",
    price: "30 Rs/piece",
    description: "Delicate, buttery cookies that pair beautifully with tea and gifting boxes.",
    image: "assets/Butter Cookies.webp",
    featuredImage: "assets/Butter Cookies.webp",
    badge: "Tea-Time Pick"
  },
  {
    name: "Homemade Fudge",
    category: "confectionery",
    price: "50 Rs/piece",
    description: "Smooth, sweet squares of homemade fudge for quick cravings or gifting.",
    image: "assets/Homemade Fudge.webp",
    featuredImage: "assets/Homemade Fudge.webp",
    badge: "Sweet Gift"
  }
];

const faqItems = [
  {
    question: "How do I place an order?",
    answer: "Message us on WhatsApp at 9830706851."
  },
  {
    question: "Is home delivery available?",
    answer: "No, home delivery is not available at the moment. All orders are for collection."
  },
  {
    question: "How far in advance should I order?",
    answer: "Earlier is better. Please place your order at least 24 hours before your scheduled collection."
  },
  {
    question: "Are your products eggless?",
    answer: "Not by default, but fully custom orders are available and you can share eggless requirements when ordering."
  },
  {
    question: "Do you offer gluten-free or vegan options?",
    answer: "Yes. Fully custom orders are available, so please share any dietary limitations, flavor preferences, or event ideas when ordering."
  }
];

const whatsappNumber = "919830706851";
const CART_STORAGE_KEY = "thePatisserieCart";

const menuGrid = document.querySelector("#menu-grid");
const featuredGrid = document.querySelector("#featured-grid");
const faqList = document.querySelector("#faq-list");
const filterButtons = document.querySelectorAll(".filter-button");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const inquiryForm = document.querySelector("#inquiry-form");
const formStatus = document.querySelector("#form-status");
const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");
const topButton = document.querySelector("[data-top-button]");
const basketToggle = document.querySelector("[data-basket-toggle]");
const basketCount = document.querySelector("[data-basket-count]");
const basketBackdrop = document.querySelector("[data-basket-backdrop]");
const basketDrawer = document.querySelector("#basket-drawer");
const basketClose = document.querySelector("[data-basket-close]");
const basketItems = document.querySelector("[data-basket-items]");
const basketEmpty = document.querySelector("[data-basket-empty]");
const basketTotal = document.querySelector("[data-basket-total]");
const basketCheckout = document.querySelector("[data-basket-checkout]");

let revealObserver;
let currentFilter = "all";
let cart = loadCart();

function buildWhatsAppUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function parsePriceValue(priceLabel) {
  const match = priceLabel.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function formatRupees(value) {
  return `${value} Rs`;
}

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function loadCart() {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return [];
    }

    const parsedCart = JSON.parse(storedCart);

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart
      .filter((item) => item && typeof item.name === "string" && typeof item.price === "string")
      .map((item) => ({
        name: item.name,
        price: item.price,
        unitPrice: Number(item.unitPrice) || parsePriceValue(item.price),
        quantity: Math.max(1, Number(item.quantity) || 1)
      }));
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    return;
  }
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
}

function getCartQuantity(itemName) {
  const matchingItem = cart.find((item) => item.name === itemName);
  return matchingItem ? matchingItem.quantity : 0;
}

function findMenuItem(itemName) {
  return menuItems.find((item) => item.name === itemName);
}

function createMenuCard(item) {
  const quantity = getCartQuantity(item.name);
  const buttonLabel = quantity > 0 ? `Add Another (${quantity})` : "Add to Basket";

  return `
    <article class="menu-card">
      <span class="menu-badge">${item.badge}</span>
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-card__body">
        <p class="menu-card__category">${formatCategory(item.category)}</p>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-card__meta">
          <span class="price-tag">${item.price}</span>
          <button class="button button-primary" type="button" data-order data-name="${item.name}">
            ${buttonLabel}
          </button>
        </div>
      </div>
    </article>
  `;
}

function createBasketItem(item, index) {
  const lineTotal = item.unitPrice * item.quantity;

  return `
    <article class="basket-item">
      <div class="basket-item__info">
        <h3>${item.name}</h3>
        <p>${item.quantity} x ${item.price}</p>
      </div>
      <div class="basket-item__meta">
        <strong>${formatRupees(lineTotal)}</strong>
        <button class="basket-remove" type="button" data-remove-index="${index}">
          Remove
        </button>
      </div>
    </article>
  `;
}

function renderMenu(filter = currentFilter) {
  if (!menuGrid) {
    return;
  }

  currentFilter = filter;

  const itemsToRender = filter === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === filter);

  menuGrid.innerHTML = itemsToRender.map(createMenuCard).join("");

  const orderButtons = document.querySelectorAll("[data-order]");
  orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.name);
    });
  });

  observeRevealTargets();
}

function renderFeatured() {
  if (!featuredGrid) {
    return;
  }

  const featuredItems = menuItems.slice(0, 3);
  featuredGrid.innerHTML = featuredItems.map((item) => `
    <article class="featured-card">
      <img src="${item.featuredImage}" alt="${item.name}">
      <div class="featured-card__body">
        <p class="featured-card__category">${formatCategory(item.category)}</p>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="featured-card__meta">
          <span class="price-tag">${item.price}</span>
          <a class="button button-secondary" href="#menu">See in menu</a>
        </div>
      </div>
    </article>
  `).join("");

  observeRevealTargets();
}

function renderFaq() {
  if (!faqList) {
    return;
  }

  faqList.innerHTML = faqItems.map((item) => `
    <article class="faq-item">
      <h3>${item.question}</h3>
      <p>${item.answer}</p>
    </article>
  `).join("");

  observeRevealTargets();
}

function renderBasket() {
  const itemCount = getCartCount();
  const totalPrice = getCartTotal();

  if (basketCount) {
    basketCount.textContent = String(itemCount);
    basketCount.classList.toggle("is-empty", itemCount === 0);
  }

  if (basketToggle) {
    const label = itemCount > 0
      ? `Open basket with ${itemCount} item${itemCount === 1 ? "" : "s"}`
      : "Open basket";

    basketToggle.setAttribute("aria-label", label);
  }

  if (!basketItems || !basketEmpty || !basketTotal || !basketCheckout) {
    return;
  }

  if (cart.length === 0) {
    basketItems.innerHTML = "";
    basketEmpty.hidden = false;
    basketTotal.textContent = formatRupees(0);
    basketCheckout.disabled = true;
    return;
  }

  basketItems.innerHTML = cart.map(createBasketItem).join("");
  basketEmpty.hidden = true;
  basketTotal.textContent = formatRupees(totalPrice);
  basketCheckout.disabled = false;
}

function addToCart(itemName) {
  const menuItem = findMenuItem(itemName);

  if (!menuItem) {
    return;
  }

  const existingItem = cart.find((item) => item.name === itemName);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: menuItem.name,
      price: menuItem.price,
      unitPrice: parsePriceValue(menuItem.price),
      quantity: 1
    });
  }

  saveCart();
  renderBasket();
  renderMenu(currentFilter);
  openBasket();
}

function removeFromCart(index) {
  if (Number.isNaN(index) || index < 0 || index >= cart.length) {
    return;
  }

  cart.splice(index, 1);
  saveCart();
  renderBasket();

  if (menuGrid) {
    renderMenu(currentFilter);
  }
}

function openBasket() {
  if (!basketDrawer) {
    return;
  }

  document.body.classList.add("is-drawer-open");
  basketDrawer.setAttribute("aria-hidden", "false");

  if (basketToggle) {
    basketToggle.setAttribute("aria-expanded", "true");
  }
}

function closeBasket() {
  if (!basketDrawer) {
    return;
  }

  document.body.classList.remove("is-drawer-open");
  basketDrawer.setAttribute("aria-hidden", "true");

  if (basketToggle) {
    basketToggle.setAttribute("aria-expanded", "false");
  }
}

function checkoutBasket() {
  if (cart.length === 0) {
    return;
  }

  const orderLines = cart.map((item) => `${item.quantity}x ${item.name} - ${formatRupees(item.unitPrice * item.quantity)}`);
  const orderMessage = [
    "Hello! I would like to place the following order with The Patisserie:",
    "",
    ...orderLines,
    "",
    `Estimated total: ${formatRupees(getCartTotal())}`,
    "Please share the next steps for collection."
  ].join("\n");

  window.location.href = buildWhatsAppUrl(orderMessage);
}

function setActiveFilter(nextFilter) {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === nextFilter);
  });
}

function initializeFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextFilter = button.dataset.filter;
      setActiveFilter(nextFilter);
      renderMenu(nextFilter);
    });
  });
}

function initializeNavigation() {
  if (!navToggle || !navLinks) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
  });
}

function initializeWhatsAppLinks() {
  whatsappLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const message = link.dataset.message || "Hello! I would like to place a custom order with The Patisserie.";
      window.location.href = buildWhatsAppUrl(message);
    });
  });
}

function initializeInquiryForm() {
  if (!inquiryForm || !formStatus) {
    return;
  }

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = inquiryForm.querySelector("#customer-name").value.trim();
    const email = inquiryForm.querySelector("#customer-email").value.trim();
    const phone = inquiryForm.querySelector("#customer-phone").value.trim();
    const date = inquiryForm.querySelector("#occasion-date").value.trim();
    const request = inquiryForm.querySelector("#customer-request").value.trim();

    if (!name || !email || !phone || !date || !request) {
      formStatus.textContent = "Please complete every field before sending your inquiry.";
      formStatus.classList.add("is-error");
      formStatus.classList.remove("is-success");
      return;
    }

    if (!inquiryForm.checkValidity()) {
      formStatus.textContent = "Please enter a valid email address and phone number.";
      formStatus.classList.add("is-error");
      formStatus.classList.remove("is-success");
      inquiryForm.reportValidity();
      return;
    }

    formStatus.textContent = "Opening WhatsApp with your inquiry...";
    formStatus.classList.add("is-success");
    formStatus.classList.remove("is-error");

    const inquiryMessage = [
      "Hello! I would like to make a custom inquiry with The Patisserie.",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Collection date: ${date}`,
      `Request: ${request}`
    ].join("\n");

    window.location.href = buildWhatsAppUrl(inquiryMessage);
  });
}

function initializeTopButton() {
  if (!topButton) {
    return;
  }

  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initializeBasket() {
  if (!basketDrawer || !basketToggle || !basketBackdrop || !basketClose || !basketCheckout || !basketItems) {
    return;
  }

  basketToggle.addEventListener("click", () => {
    if (document.body.classList.contains("is-drawer-open")) {
      closeBasket();
      return;
    }

    openBasket();
  });

  basketClose.addEventListener("click", closeBasket);
  basketBackdrop.addEventListener("click", closeBasket);
  basketCheckout.addEventListener("click", checkoutBasket);

  basketItems.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-index]");

    if (!removeButton) {
      return;
    }

    removeFromCart(Number(removeButton.dataset.removeIndex));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("is-drawer-open")) {
      closeBasket();
    }
  });
}

function initializeRevealObserver() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".story-card, .featured-card, .menu-card, .faq-item, .about-panel, .gallery-card, .inquiry-copy, .inquiry-form, .section-heading").forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  observeRevealTargets();
}

function observeRevealTargets() {
  const revealTargets = document.querySelectorAll(".story-card, .featured-card, .menu-card, .faq-item, .about-panel, .gallery-card, .inquiry-copy, .inquiry-form, .section-heading");

  revealTargets.forEach((target) => {
    if (target.dataset.revealBound === "true") {
      return;
    }

    target.dataset.revealBound = "true";

    if (revealObserver) {
      revealObserver.observe(target);
    } else {
      target.classList.add("is-visible");
    }
  });
}

document.body.classList.add("is-ready");
initializeRevealObserver();
renderFeatured();
renderMenu(currentFilter);
renderFaq();
renderBasket();
initializeFilters();
initializeNavigation();
initializeWhatsAppLinks();
initializeInquiryForm();
initializeTopButton();
initializeBasket();
