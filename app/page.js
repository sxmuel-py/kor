"use client";

import { useState } from "react";

const menuItems = [
  {
    name: "Jollof Rice + Chicken",
    description: "Smoky party jollof with a well-seasoned chicken portion.",
    price: 4500,
    badge: "Available Today",
    badgeType: "available",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(162, 47, 0, 0.92), rgba(231, 118, 26, 0.78))",
  },
  {
    name: "Fried Rice + Turkey",
    description: "Colorful fried rice served with juicy peppered turkey.",
    price: 5200,
    badge: "Selling Fast",
    badgeType: "popular",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(66, 123, 43, 0.92), rgba(214, 168, 41, 0.76))",
  },
  {
    name: "Ofada Rice + Sauce",
    description: "Local ofada rice with rich ayamase-style sauce.",
    price: 4800,
    badge: "Available Today",
    badgeType: "available",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(64, 100, 28, 0.94), rgba(125, 61, 21, 0.78))",
  },
  {
    name: "Spaghetti + Beef",
    description: "Savory spaghetti tossed in sauce and paired with tender beef.",
    price: 4200,
    badge: "Available Today",
    badgeType: "available",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(140, 42, 26, 0.92), rgba(242, 153, 74, 0.82))",
  },
  {
    name: "Food Bowl Combo",
    description: "Balanced bowl with rice, protein, veggies, and sauce.",
    price: 5500,
    badge: "Selling Fast",
    badgeType: "popular",
    image:
      "https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(120, 55, 18, 0.92), rgba(74, 129, 88, 0.78))",
  },
  {
    name: "Lunch Pack Special",
    description: "A practical lunch pack for busy Abuja workdays and meetings.",
    price: 4000,
    badge: "Available Today",
    badgeType: "available",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(194, 88, 29, 0.92), rgba(78, 109, 157, 0.74))",
  },
  {
    name: "Small Chops Tray",
    description: "Perfect add-on for office hangouts, birthdays, and quick events.",
    price: 8500,
    badge: "Selling Fast",
    badgeType: "popular",
    image:
      "https://images.unsplash.com/photo-1604908554027-1d5d4a4d7d10?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(113, 35, 10, 0.94), rgba(213, 132, 58, 0.78))",
  },
  {
    name: "Corporate Catering Setup",
    description: "Bulk meal service for meetings, teams, and private events.",
    price: 25000,
    badge: "Book Ahead",
    badgeType: "available",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    visual:
      "linear-gradient(135deg, rgba(51, 60, 87, 0.92), rgba(205, 111, 57, 0.8))",
  },
];

const whatsappNumber = "2348000000000";

function formatPrice(amount) {
  return `N${amount.toLocaleString("en-NG")}`;
}

function buildWhatsappLink({ meal, quantity, name, phone }) {
  const lines = [
    "Hello Korbis Eat, I want to place an order.",
    `Meal: ${meal}`,
    `Quantity: ${quantity}`,
  ];

  if (name) {
    lines.push(`Name: ${name}`);
  }

  if (phone) {
    lines.push(`Phone: ${phone}`);
  }

  lines.push("Please confirm availability for today in Abuja.");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function HomePage() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedMeal, setSelectedMeal] = useState(menuItems[0].name);
  const [quantity, setQuantity] = useState("1");

  const orderLink = buildWhatsappLink({
    meal: selectedMeal,
    quantity,
    name: customerName.trim(),
    phone: customerPhone.trim(),
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    window.open(orderLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top">
          Korbis Eat
        </a>
        <a className="topbar-link" href="#today-menu">
          Today&apos;s Menu
        </a>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-copy">
            <span className="eyebrow">Daily food and catering in Abuja</span>
            <h1>See Today&apos;s Meals. Order in Seconds.</h1>
            <p className="hero-text">
              Stop answering &quot;what&apos;s available?&quot; all day. Show today&apos;s
              meals, prices, and ordering path instantly so customers can pick
              faster without waiting for replies.
            </p>
            <p className="hero-tension">
              No more &quot;what&apos;s available today?&quot; messages before every order.
            </p>
            <div className="hero-trust-row">
              <span>Fresh daily menu</span>
              <span>Fast Abuja delivery</span>
              <span>Built for repeat orders</span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#today-menu">
                View Today&apos;s Menu
              </a>
              <a className="button button-secondary" href="#quick-order">
                Order Now
              </a>
            </div>
            <ul className="hero-points">
              <li>See available meals instantly</li>
              <li>Pick what you want in seconds</li>
              <li>Order lunch packs or event catering faster</li>
            </ul>
          </div>

          <div className="hero-panel">
            <div className="hero-visual-frame">
              <div className="hero-spotlight">
                <div className="hero-spotlight-copy">
                  <p className="mini-label">Today&apos;s lunch drop</p>
                  <h2>Customers see the food and order immediately</h2>
                  <p>
                    What is available today, how much it costs, and how to order
                    all become obvious in one glance.
                  </p>
                </div>
                <div className="hero-food-photo">
                  <img src={menuItems[0].image} alt={menuItems[0].name} />
                </div>
                <div className="hero-dish-stack">
                  <div className="hero-dish hero-dish-primary">
                    <span>Jollof Rice + Chicken</span>
                    <strong>{formatPrice(4500)}</strong>
                  </div>
                  <div className="hero-dish hero-dish-secondary">
                    <span>Food Bowl Combo</span>
                    <strong>{formatPrice(5500)}</strong>
                  </div>
                </div>
              </div>
              <div className="hero-card">
                <div className="hero-card-top">
                  <div>
                    <p className="mini-label">Today&apos;s ordering flow</p>
                    <strong>No more &quot;what&apos;s available?&quot; chats</strong>
                  </div>
                  <span className="hero-availability">6 meals live now</span>
                </div>
                <div className="flow-step">
                  <span className="flow-number">1</span>
                  <div>
                    <strong>View today&apos;s meals</strong>
                    <p>No need to ask what is available first.</p>
                  </div>
                </div>
                <div className="flow-step">
                  <span className="flow-number">2</span>
                  <div>
                    <strong>Select your meal</strong>
                    <p>See price, availability, and details immediately.</p>
                  </div>
                </div>
                <div className="flow-step">
                  <span className="flow-number">3</span>
                  <div>
                    <strong>Send order quickly</strong>
                    <p>Prefilled WhatsApp message cuts extra chat.</p>
                  </div>
                </div>
              </div>
              <div className="hero-micro-proof">
                <div>
                  <strong>3-second clarity</strong>
                  <span>Customers instantly see what is available and what to do next</span>
                </div>
                <div>
                  <strong>Faster than chat-first ordering</strong>
                  <span>Customers can order without waiting for replies</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="proof-strip">
          <div className="proof-item">
            <strong>Daily Fresh Meals</strong>
            <span>Prepared for same-day orders</span>
          </div>
          <div className="proof-item">
            <strong>Lunch Packs</strong>
            <span>Great for offices and busy teams</span>
          </div>
          <div className="proof-item">
            <strong>Catering Services</strong>
            <span>Corporate and private events in Abuja</span>
          </div>
        </section>

        <section className="section menu-section" id="today-menu">
          <div className="section-heading">
            <span className="eyebrow">Today&apos;s Menu</span>
            <h2>Customers can see available meals without asking first</h2>
            <p>
              A clear daily menu helps people order faster, reduces repeated
              questions, and makes Korbis Eat look more organized.
            </p>
            <p className="section-tension">
              No more &quot;what do you have today?&quot; messages before every order.
            </p>
          </div>

          <div className="menu-grid">
            {menuItems.map((item) => (
              <article className="menu-card" key={item.name}>
                <div
                  className="menu-visual"
                  style={{ background: item.visual }}
                >
                  <img className="menu-photo" src={item.image} alt={item.name} />
                  <span className="menu-kicker">Today&apos;s special</span>
                  <span>{item.name}</span>
                </div>
                <div className="menu-body">
                  <div className="menu-meta">
                    <span className={`badge badge-${item.badgeType}`}>
                      {item.badge}
                    </span>
                    <strong className="price">{formatPrice(item.price)}</strong>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="price-row">
                    <div className="price-block">
                      <span className="price-label">From</span>
                      <span className="price">{formatPrice(item.price)}</span>
                    </div>
                    <button
                      className="button button-primary"
                      type="button"
                      onClick={() => setSelectedMeal(item.name)}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section order-section" id="quick-order">
          <div className="section-heading">
            <span className="eyebrow">Quick Order</span>
            <h2>Simple ordering, no stress</h2>
            <p>
              The goal is simple: let customers choose their meal, fill in a few
              details, and send an order without unnecessary back-and-forth.
            </p>
          </div>

          <div className="order-layout">
            <div className="order-benefits">
              <div className="benefit-card">
                <span className="mini-label">Why it feels easier</span>
                <h3>Why this flow converts better</h3>
                <ul>
                  <li>Customers know exactly what is available today</li>
                  <li>Prices are visible upfront</li>
                  <li>The chosen meal is inserted automatically</li>
                  <li>WhatsApp messages start with the right context</li>
                </ul>
                <p className="benefit-tension">
                  Instead of answering the same questions repeatedly, customers
                  can go straight from seeing to ordering.
                </p>
              </div>
            </div>

            <form className="order-form" onSubmit={handleSubmit}>
              <div className="order-form-head">
                <span className="mini-label">Quick order</span>
                <h3>Send a clean order in under a minute</h3>
                <p>
                  Simple details, selected meal, and a ready-to-send WhatsApp
                  message.
                </p>
              </div>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  required
                />
              </label>

              <label>
                Phone
                <input
                  type="tel"
                  name="phone"
                  placeholder="0801 234 5678"
                  value={customerPhone}
                  onChange={(event) => setCustomerPhone(event.target.value)}
                  required
                />
              </label>

              <label>
                Meal
                <select
                  name="meal"
                  value={selectedMeal}
                  onChange={(event) => setSelectedMeal(event.target.value)}
                  required
                >
                  {menuItems.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name} - {formatPrice(item.price)}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Quantity
                <input
                  type="number"
                  name="quantity"
                  min="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value || "1")}
                  required
                />
              </label>

              <div className="selected-summary">
                Selected meal: {selectedMeal} x {quantity}
              </div>

              <div className="form-actions">
                <button className="button button-primary" type="submit">
                  Send WhatsApp Order
                </button>
                <a
                  className="button button-secondary"
                  href={orderLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Order Selected Meal
                </a>
              </div>
            </form>
          </div>
        </section>

        <section className="section reassurance-section">
          <div className="section-heading">
            <span className="eyebrow">Why Customers Trust It</span>
            <h2>Everything they need to decide is already on the page</h2>
          </div>

          <div className="trust-grid">
            <article className="trust-card">
              <span className="trust-icon">01</span>
              <h3>Daily fresh meals</h3>
              <p>Show what&apos;s available today so customers can choose faster.</p>
            </article>
            <article className="trust-card">
              <span className="trust-icon">02</span>
              <h3>Fast delivery</h3>
              <p>Clear ordering details make delivery coordination easier.</p>
            </article>
            <article className="trust-card">
              <span className="trust-icon">03</span>
              <h3>Corporate & private catering</h3>
              <p>Lunch packs and event orders can start from one clear CTA.</p>
            </article>
            <article className="trust-card">
              <span className="trust-icon">04</span>
              <h3>Abuja orders made easy</h3>
              <p>
                Customers spend less time asking questions and more time placing
                orders.
              </p>
            </article>
          </div>
        </section>

        <section className="section final-cta">
          <div className="final-cta-card">
            <span className="eyebrow">Make Ordering Easier</span>
            <h2>Ready to order without the stress?</h2>
            <p>
              Make daily ordering easier for your customers with a simple menu,
              visible prices, and a faster path to WhatsApp.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#today-menu">
                See Today&apos;s Meals
              </a>
              <a className="button button-secondary" href="#quick-order">
                Start an Order
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
