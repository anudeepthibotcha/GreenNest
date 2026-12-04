import React, { useEffect, useMemo, useState } from "react";

import {
  categories,
  starterProducts,
  starterServices,
  starterProviders,
  readSaved,
} from "./data";

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const today = () => {
  const date = new Date();
  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  );

  return localDate.toISOString().split("T")[0];
};

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <span className="product-tag">{product.type}</span>
      </div>

      <div className="product-details">
        <div className="product-category">{product.category}</div>

        <h3>{product.name}</h3>

        <p className="product-description">{product.description}</p>

        <div className="product-rating">
          <span>★</span> {product.rating || "New"} / 5
        </div>

        <div className="product-bottom">
          <div>
            <strong>{money(product.price)}</strong>
            <small>{product.stock} available</small>
          </div>

          <button
            className="button button-primary button-small"
            onClick={() => onAdd(product)}
            disabled={product.stock <= 0}
          >
            {product.stock > 0 ? "Add to cart +" : "Out of stock"}
          </button>
        </div>

        <div className="care-note">
          <strong>Care tip:</strong> {product.care}
        </div>
      </div>
    </article>
  );
}

const serviceImages = {
  "Plant Installation":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop",

  "Garden Maintenance":
    "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=200&h=200&fit=crop",

  "Lawn Care":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop",

  "Balcony Garden Setup":
    "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200&h=200&fit=crop",

  "Plant Repotting":
    "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200&h=200&fit=crop",

  "Terrace Garden Setup":
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&h=200&fit=crop",

  "Pruning and Trimming":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop",

  "Kitchen Garden Setup":
    "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=200&h=200&fit=crop",

  "Plant Health Consultation":
    "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200&h=200&fit=crop",

  "Seasonal Garden Cleanup":
    "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200&h=200&fit=crop",
};

const serviceFallbackIcons = {
  "Plant Installation": "🪴",
  "Garden Maintenance": "🌿",
  "Lawn Care": "🌱",
  "Balcony Garden Setup": "🏡",
  "Plant Repotting": "🪴",
  "Terrace Garden Setup": "🌳",
  "Pruning and Trimming": "✂️",
  "Kitchen Garden Setup": "🥬",
  "Plant Health Consultation": "🔎",
  "Seasonal Garden Cleanup": "🍃",
};

function ServiceCard({ service, onBook }) {
  const fallbackIcon =
    service.emoji ||
    serviceFallbackIcons[service.name] ||
    "🌿";

  return (
    <article className="service-card">
      <div className="service-icon">
        <span>{fallbackIcon}</span>

        <img
          src={serviceImages[service.name]}
          alt={service.name}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </div>

      <div className="service-bottom">
        <div>
          <strong>{money(service.price)}</strong>
          <small>{service.duration}</small>
        </div>

        <button
          className="button button-outline button-small"
          onClick={() => onBook(service.name)}
        >
          Book now
        </button>
      </div>
    </article>
  );
}

function StatusBadge({ status }) {
  const className = status
    .toLowerCase()
    .replaceAll(" ", "-");

  return <span className={`status-badge ${className}`}>{status}</span>;
}

function EmptyState({ icon = "🌱", title, description }) {
  return (
    <div className="empty-state">
      <div>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function App() {
  // Main application state
  const [role, setRole] = useState("Customer");
  const [activeTab, setActiveTab] = useState("home");

  const [products, setProducts] = useState(() =>
    readSaved("gn_products", starterProducts)
  );

  const [orders, setOrders] = useState(() =>
    readSaved("gn_orders", [])
  );

  const [bookings, setBookings] = useState(() =>
    readSaved("gn_bookings", [])
  );

  const [providers, setProviders] = useState(() =>
    readSaved("gn_providers", starterProviders)
  );

  const [cart, setCart] = useState(() =>
    readSaved("gn_cart", [])
  );

  const [user, setUser] = useState(() =>
    readSaved("gn_user", null)
  );

  // Search and filter state
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [plantTypeFilter, setPlantTypeFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);

  // Modal and notification state
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [toast, setToast] = useState("");

  // Login form state
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    role: "Customer",
  });

  // Service booking state
  const [selectedService, setSelectedService] = useState(
    starterServices[0].name
  );

  const [bookingForm, setBookingForm] = useState({
    address: "",
    date: "",
    time: "",
    gardener: "Any available gardener",
  });

  // Vendor product form
  const emptyProductForm = {
    name: "",
    category: "Indoor Plants",
    type: "Indoor",
    price: "",
    stock: "",
    description: "",
    care: "",
    image: "",
  };

  const [productForm, setProductForm] = useState(emptyProductForm);

  // Persist application data in browser storage
  useEffect(() => {
    localStorage.setItem("gn_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("gn_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("gn_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("gn_providers", JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem("gn_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("gn_user", JSON.stringify(user));
  }, [user]);

  // Automatically remove notification messages
  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast("");
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // Derived product list
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      const matchesType =
        plantTypeFilter === "All" ||
        product.type === plantTypeFilter;

      const matchesPrice = Number(product.price) <= maxPrice;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesPrice
      );
    });
  }, [
    products,
    search,
    categoryFilter,
    plantTypeFilter,
    maxPrice,
  ]);

  // Convert cart IDs into complete product details
  const cartItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find(
          (product) => product.id === item.productId
        );

        return product
          ? { ...product, quantity: item.quantity }
          : null;
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalOrderValue = orders.reduce(
    (total, order) => total + order.total,
    0
  );

  // Navigation helpers
  const goTo = (tab) => {
    setActiveTab(tab);
    setSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeRole = (newRole) => {
    setRole(newRole);

    if (newRole === "Vendor") {
      goTo("vendor");
    } else if (newRole === "Admin") {
      goTo("admin");
    } else {
      goTo("home");
    }
  };

  // Add product to cart
  const addToCart = (product) => {
    if (product.stock <= 0) {
      setToast("This product is currently unavailable.");
      return;
    }

    const existingItem = cart.find(
      (item) => item.productId === product.id
    );

    const currentQuantity = existingItem?.quantity || 0;

    if (currentQuantity >= product.stock) {
      setToast("You cannot add more than the available stock.");
      return;
    }

    if (existingItem) {
      setCart((current) =>
        current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart((current) => [
        ...current,
        { productId: product.id, quantity: 1 },
      ]);
    }

    setToast(`${product.name} added to cart.`);
  };

  // Change cart quantity
  const updateCartQuantity = (productId, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Place an order
  const handleCheckout = () => {
    if (!user) {
      setToast("Please sign in before placing an order.");
      setShowCart(false);
      setShowAuth(true);
      return;
    }

    if (cartItems.length === 0) return;

    const unavailableItem = cartItems.find(
      (item) =>
        item.stock < item.quantity
    );

    if (unavailableItem) {
      setToast(`${unavailableItem.name} has insufficient stock.`);
      return;
    }

    const newOrder = {
      id: `GN${Date.now().toString().slice(-7)}`,
      customer: user.name,
      email: user.email,
      date: new Date().toLocaleDateString("en-IN"),
      items: cartItems.map((item) => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: cartTotal,
      status: "Order received",
    };

    // Reduce product stock
    setProducts((current) =>
      current.map((product) => {
        const orderedItem = cartItems.find(
          (item) => item.id === product.id
        );

        return orderedItem
          ? {
              ...product,
              stock: product.stock - orderedItem.quantity,
            }
          : product;
      })
    );

    setOrders((current) => [newOrder, ...current]);
    setCart([]);
    setShowCart(false);
    goTo("orders");
    setToast("Your order has been placed successfully!");
  };

  // Select a gardening service
  const chooseService = (serviceName) => {
    setSelectedService(serviceName);
    goTo("services");
  };

  // Submit gardening service booking
  const handleBooking = (event) => {
    event.preventDefault();

    if (!user) {
      setToast("Please sign in before booking a service.");
      setShowAuth(true);
      return;
    }

    if (!bookingForm.address.trim()) {
      setToast("Please enter your service address.");
      return;
    }

    if (bookingForm.date < today()) {
      setToast("Please select a valid service date.");
      return;
    }

    const service = starterServices.find(
      (item) => item.name === selectedService
    );

    if (!service) return;

    const newBooking = {
      id: `GB${Date.now().toString().slice(-7)}`,
      customer: user.name,
      email: user.email,
      service: service.name,
      price: service.price,
      address: bookingForm.address,
      date: bookingForm.date,
      time: bookingForm.time,
      gardener: bookingForm.gardener,
      status: "Pending",
    };

    setBookings((current) => [newBooking, ...current]);

    setBookingForm({
      address: "",
      date: "",
      time: "",
      gardener: "Any available gardener",
    });

    goTo("orders");
    setToast("Your gardening service request was submitted!");
  };

  // Register / demo sign-in
  const handleAuth = (event) => {
    event.preventDefault();

    if (!authForm.name.trim() || !authForm.email.trim()) {
      setToast("Please fill in your name and email.");
      return;
    }

    const newUser = {
      name: authForm.name.trim(),
      email: authForm.email.trim(),
    };

    setUser(newUser);
    setShowAuth(false);
    changeRole(authForm.role);
    setToast(`Welcome to GreenNest, ${newUser.name}!`);
  };

  const logout = () => {
    setUser(null);
    setRole("Customer");
    goTo("home");
    setToast("You have signed out.");
  };

  // Add product from vendor dashboard
  const handleAddProduct = (event) => {
    event.preventDefault();

    if (
      !productForm.name.trim() ||
      Number(productForm.price) <= 0 ||
      Number(productForm.stock) < 0
    ) {
      setToast("Please enter valid product information.");
      return;
    }

    const newProduct = {
      ...productForm,
      id: Date.now(),
      price: Number(productForm.price),
      stock: Number(productForm.stock),
      rating: 5.0,
      image:
        productForm.image.trim() ||
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700",
    };

    setProducts((current) => [newProduct, ...current]);
    setProductForm(emptyProductForm);
    setToast("Product listing added successfully!");
  };

  // Delete a vendor product
  const deleteProduct = (productId) => {
    setProducts((current) =>
      current.filter((product) => product.id !== productId)
    );

    setCart((current) =>
      current.filter((item) => item.productId !== productId)
    );

    setToast("Product removed.");
  };

  // Update a booking
  const updateBookingStatus = (bookingId, status) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status }
          : booking
      )
    );

    setToast(`Booking ${status.toLowerCase()}.`);
  };

  // Update provider approval status
  const updateProviderStatus = (providerId, status) => {
    setProviders((current) =>
      current.map((provider) =>
        provider.id === providerId
          ? { ...provider, status }
          : provider
      )
    );

    setToast(`Provider ${status.toLowerCase()}.`);
  };

  const allOrders = orders.length;
  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  return (
    <div className="app-shell">
      {/* HEADER */}
      <header className="site-header">
        <div className="header-inner">
          <button
            className="brand"
            onClick={() => goTo("home")}
            aria-label="GreenNest home"
          >
            <span className="brand-icon">🌿</span>

            <span>
              <strong>GreenNest</strong>
              <small>Grow a greener tomorrow</small>
            </span>
          </button>

          <nav className="main-nav">
            {role === "Customer" && (
              <>
                <button
                  className={activeTab === "home" ? "nav-active" : ""}
                  onClick={() => goTo("home")}
                >
                  Home
                </button>

                <button
                  className={activeTab === "shop" ? "nav-active" : ""}
                  onClick={() => goTo("shop")}
                >
                  Shop
                </button>

                <button
                  className={activeTab === "services" ? "nav-active" : ""}
                  onClick={() => goTo("services")}
                >
                  Gardening Services
                </button>

                <button
                  className={activeTab === "orders" ? "nav-active" : ""}
                  onClick={() => goTo("orders")}
                >
                  My Orders
                </button>
              </>
            )}

            {role === "Vendor" && (
              <button
                className="nav-active"
                onClick={() => goTo("vendor")}
              >
                Vendor Dashboard
              </button>
            )}

            {role === "Admin" && (
              <button
                className="nav-active"
                onClick={() => goTo("admin")}
              >
                Admin Dashboard
              </button>
            )}
          </nav>

          <div className="header-actions">
            <label className="role-control">
              <span>Preview as</span>

              <select
                value={role}
                onChange={(event) =>
                  changeRole(event.target.value)
                }
              >
                <option value="Customer">Customer</option>
                <option value="Vendor">Vendor</option>
                <option value="Admin">Admin</option>
              </select>
            </label>

            {role === "Customer" && (
              <button
                className="cart-button"
                onClick={() => setShowCart(true)}
                aria-label="Open shopping cart"
              >
                🛒 <span>Cart</span>
                <b>{cartCount}</b>
              </button>
            )}

            {user ? (
              <div className="user-control">
                <span className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </span>

                <button
                  className="sign-in-button"
                  onClick={logout}
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                className="button button-primary sign-in-button"
                onClick={() => setShowAuth(true)}
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* CUSTOMER HOME */}
        {role === "Customer" && activeTab === "home" && (
          <>
            <section className="hero-section">
              <div className="hero-content">
                <span className="eyebrow">
                  <span>✦</span> YOUR GARDENING PARTNER
                </span>

                <h1>
                  Bring Nature
                  <br />
                  <span>Closer to Home.</span>
                </h1>

                <p>
                  Discover beautiful plants, gardening essentials,
                  and trusted professionals to create the garden
                  you've always dreamed of.
                </p>

                <form
                  className="hero-search"
                  onSubmit={(event) => {
                    event.preventDefault();
                    goTo("shop");
                  }}
                >
                  <span>🔍</span>

                  <input
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    placeholder="Search plants, seeds, pots..."
                  />

                  <button className="button button-primary">
                    Explore
                  </button>
                </form>

                <div className="hero-trust">
                  <span>✓ Quality plants</span>
                  <span>✓ Trusted professionals</span>
                  <span>✓ Easy booking</span>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-image-card">
                  <img
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000"
                    alt="Beautiful green home garden"
                  />
                </div>

                <div className="floating-note">
                  <span>🌱</span>
                  <div>
                    <strong>Grow naturally</strong>
                    <small>One plant at a time</small>
                  </div>
                </div>
              </div>
            </section>

            <section className="stats-strip">
              <div>
                <strong>50+</strong>
                <span>Plant varieties</span>
              </div>

              <div>
                <strong>20+</strong>
                <span>Gardening services</span>
              </div>

              <div>
                <strong>100%</strong>
                <span>Nature inspired</span>
              </div>

              <div>
                <strong>Easy</strong>
                <span>Online ordering</span>
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EXPLORE OUR COLLECTION</span>
                  <h2>Shop by Category</h2>
                  <p>Find the right essentials for your green space.</p>
                </div>

                <button
                  className="text-link"
                  onClick={() => goTo("shop")}
                >
                  View all products →
                </button>
              </div>

              <div className="category-grid">
                {[
                  ["🪴", "Indoor Plants"],
                  ["🌳", "Outdoor Plants"],
                  ["🌸", "Flowering Plants"],
                  ["🌱", "Seeds"],
                  ["🏺", "Pots & Planters"],
                  ["🧰", "Gardening Tools"],
                ].map(([icon, name]) => (
                  <button
                    key={name}
                    className="category-card"
                    onClick={() => {
                      setCategoryFilter(name);
                      goTo("shop");
                    }}
                  >
                    <span>{icon}</span>
                    <strong>{name}</strong>
                    <small>Explore collection →</small>
                  </button>
                ))}
              </div>
            </section>

            <section className="section section-muted">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">HANDPICKED FOR YOU</span>
                  <h2>Popular Plants & Products</h2>
                  <p>Bring a little more green into your everyday life.</p>
                </div>

                <button
                  className="text-link"
                  onClick={() => goTo("shop")}
                >
                  Shop all →
                </button>
              </div>

              <div className="product-grid">
                {products.slice(0, 4).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAdd={addToCart}
                  />
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EXPERT HELP AT YOUR DOORSTEP</span>
                  <h2>Gardening Services</h2>
                  <p>
                    Professional assistance to keep your garden
                    healthy and beautiful.
                  </p>
                </div>

                <button
                  className="text-link"
                  onClick={() => goTo("services")}
                >
                  All services →
                </button>
              </div>

              <div className="service-grid">
                {starterServices.slice(0, 3).map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onBook={chooseService}
                  />
                ))}
              </div>
            </section>

            <section className="green-promo">
              <div>
                <span className="eyebrow">GROW WITH GREENNEST</span>
                <h2>Your dream garden starts with one small step.</h2>
                <p>
                  Explore our collection and let nature become a
                  part of your everyday life.
                </p>

                <button
                  className="button button-light"
                  onClick={() => goTo("shop")}
                >
                  Start exploring →
                </button>
              </div>

              <div className="promo-emoji">🌿</div>
            </section>
          </>
        )}

        {/* PRODUCT SHOP */}
        {role === "Customer" && activeTab === "shop" && (
          <section className="section page-section">
            <div className="page-heading">
              <span className="eyebrow">THE GREENER SIDE OF LIFE</span>
              <h1>Explore Our Products</h1>
              <p>
                Find plants, seeds, planters, and gardening tools
                for your home and garden.
              </p>
            </div>

            <div className="shop-toolbar">
              <div className="search-box">
                <span>🔍</span>
                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search for a product..."
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(event.target.value)
                }
              >
                <option value="All">All categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                value={plantTypeFilter}
                onChange={(event) =>
                  setPlantTypeFilter(event.target.value)
                }
              >
                <option value="All">Indoor & Outdoor</option>
                <option value="Indoor">Indoor</option>
                <option value="Outdoor">Outdoor</option>
              </select>
            </div>

            <div className="price-filter">
              <label>
                Maximum price: <strong>{money(maxPrice)}</strong>
              </label>

              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={maxPrice}
                onChange={(event) =>
                  setMaxPrice(Number(event.target.value))
                }
              />

              <button
                className="text-link"
                onClick={() => {
                  setCategoryFilter("All");
                  setPlantTypeFilter("All");
                  setMaxPrice(5000);
                  setSearch("");
                }}
              >
                Clear filters
              </button>
            </div>

            <div className="result-count">
              Showing {filteredProducts.length} products
            </div>

            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAdd={addToCart}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="🔎"
                title="No products found"
                description="Try changing your search or filter settings."
              />
            )}
          </section>
        )}

        {/* GARDENING SERVICES */}
        {role === "Customer" && activeTab === "services" && (
          <section className="section page-section">
            <div className="page-heading">
              <span className="eyebrow">PROFESSIONAL GARDEN CARE</span>
              <h1>Gardening Services</h1>
              <p>
                Book experienced gardening professionals for your
                home, balcony, lawn, and garden.
              </p>
            </div>

            <div className="service-grid service-grid-large">
              {starterServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onBook={chooseService}
                />
              ))}
            </div>

            <div className="booking-panel" id="booking-form">
              <div className="booking-info">
                <span className="eyebrow">BOOK YOUR SERVICE</span>
                <h2>Let's plan your garden visit.</h2>

                <p>
                  Choose a service, select a convenient date and time,
                  and submit your request. The service provider can
                  confirm the booking from the vendor dashboard.
                </p>

                <div className="booking-benefit">
                  <span>✓</span> Convenient scheduling
                </div>

                <div className="booking-benefit">
                  <span>✓</span> Transparent service pricing
                </div>

                <div className="booking-benefit">
                  <span>✓</span> Booking status updates
                </div>
              </div>

              <form
                className="booking-form"
                onSubmit={handleBooking}
              >
                <h3>Service Request</h3>

                <label>Choose a service</label>

                <select
                  value={selectedService}
                  onChange={(event) =>
                    setSelectedService(event.target.value)
                  }
                >
                  {starterServices.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name} - {money(service.price)}
                    </option>
                  ))}
                </select>

                <label>Service address</label>

                <textarea
                  value={bookingForm.address}
                  onChange={(event) =>
                    setBookingForm({
                      ...bookingForm,
                      address: event.target.value,
                    })
                  }
                  placeholder="Enter your complete address"
                  rows="3"
                  required
                />

                <div className="form-two-columns">
                  <div>
                    <label>Preferred date</label>

                    <input
                      type="date"
                      min={today()}
                      value={bookingForm.date}
                      onChange={(event) =>
                        setBookingForm({
                          ...bookingForm,
                          date: event.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label>Preferred time</label>

                    <select
                      value={bookingForm.time}
                      onChange={(event) =>
                        setBookingForm({
                          ...bookingForm,
                          time: event.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select time</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                    </select>
                  </div>
                </div>

                <label>Gardener preference</label>

                <select
                  value={bookingForm.gardener}
                  onChange={(event) =>
                    setBookingForm({
                      ...bookingForm,
                      gardener: event.target.value,
                    })
                  }
                >
                  <option>Any available gardener</option>
                  <option>Rahul Kumar</option>
                  <option>Arjun Reddy</option>
                  <option>Priya Sharma</option>
                </select>

                <button className="button button-primary button-full">
                  Submit Booking Request →
                </button>

                <small className="form-note">
                  Submitting this request does not process a payment.
                </small>
              </form>
            </div>
          </section>
        )}

        {/* CUSTOMER ORDERS */}
        {role === "Customer" && activeTab === "orders" && (
          <section className="section page-section">
            <div className="page-heading">
              <span className="eyebrow">YOUR GRENNEST ACTIVITY</span>
              <h1>My Orders & Bookings</h1>
              <p>
                Track your plant purchases and gardening service requests.
              </p>
            </div>

            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <span>📦</span>
                <strong>{orders.length}</strong>
                <small>Total orders</small>
              </div>

              <div className="dashboard-stat">
                <span>🌿</span>
                <strong>{bookings.length}</strong>
                <small>Service bookings</small>
              </div>

              <div className="dashboard-stat">
                <span>₹</span>
                <strong>{money(totalOrderValue)}</strong>
                <small>Product order value</small>
              </div>
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Product Orders</h2>
                  <p>Your recently placed orders.</p>
                </div>

                <button
                  className="button button-outline button-small"
                  onClick={() => goTo("shop")}
                >
                  Shop products
                </button>
              </div>

              {orders.length === 0 ? (
                <EmptyState
                  icon="📦"
                  title="No orders yet"
                  description="Your product orders will appear here."
                />
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td><strong>{order.id}</strong></td>
                          <td>{order.date}</td>
                          <td>
                            {order.items.map((item) => (
                              <div key={item.productId}>
                                {item.name} × {item.quantity}
                              </div>
                            ))}
                          </td>
                          <td>{money(order.total)}</td>
                          <td>
                            <StatusBadge status={order.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Gardening Service Bookings</h2>
                  <p>Track your service requests and confirmations.</p>
                </div>

                <button
                  className="button button-outline button-small"
                  onClick={() => goTo("services")}
                >
                  Book a service
                </button>
              </div>

              {bookings.length === 0 ? (
                <EmptyState
                  icon="🌳"
                  title="No service bookings yet"
                  description="Your gardening service requests will appear here."
                />
              ) : (
                <div className="booking-list">
                  {bookings.map((booking) => (
                    <div className="booking-row" key={booking.id}>
                      <div className="booking-row-icon">🌿</div>

                      <div className="booking-row-main">
                        <strong>{booking.service}</strong>
                        <small>
                          {booking.id} · {booking.date} · {booking.time}
                        </small>
                        <small>{booking.address}</small>
                        <small>Gardener: {booking.gardener}</small>
                      </div>

                      <div className="booking-row-price">
                        <strong>{money(booking.price)}</strong>
                        <StatusBadge status={booking.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* VENDOR DASHBOARD */}
        {role === "Vendor" && activeTab === "vendor" && (
          <section className="section page-section">
            <div className="page-heading dashboard-page-heading">
              <div>
                <span className="eyebrow">NURSERY & GARDENER PORTAL</span>
                <h1>Vendor Dashboard</h1>
                <p>
                  Manage product listings, available stock, and
                  gardening service requests.
                </p>
              </div>

              <span className="dashboard-role">Vendor workspace</span>
            </div>

            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <span>🌱</span>
                <strong>{products.length}</strong>
                <small>Listed products</small>
              </div>

              <div className="dashboard-stat">
                <span>📦</span>
                <strong>
                  {products.reduce(
                    (sum, product) => sum + product.stock,
                    0
                  )}
                </strong>
                <small>Total stock units</small>
              </div>

              <div className="dashboard-stat">
                <span>📅</span>
                <strong>{bookings.length}</strong>
                <small>Service requests</small>
              </div>

              <div className="dashboard-stat">
                <span>⏳</span>
                <strong>{pendingBookings}</strong>
                <small>Pending bookings</small>
              </div>
            </div>

            <div className="vendor-layout">
              <div className="content-card">
                <div className="table-heading">
                  <div>
                    <h2>Add a New Product</h2>
                    <p>Enter the details of your nursery product.</p>
                  </div>
                </div>

                <form
                  className="vendor-form"
                  onSubmit={handleAddProduct}
                >
                  <label>Product name</label>

                  <input
                    value={productForm.name}
                    onChange={(event) =>
                      setProductForm({
                        ...productForm,
                        name: event.target.value,
                      })
                    }
                    placeholder="Example: Money Plant"
                    required
                  />

                  <div className="form-two-columns">
                    <div>
                      <label>Category</label>

                      <select
                        value={productForm.category}
                        onChange={(event) =>
                          setProductForm({
                            ...productForm,
                            category: event.target.value,
                          })
                        }
                      >
                        {categories.map((category) => (
                          <option key={category}>{category}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label>Plant type</label>

                      <select
                        value={productForm.type}
                        onChange={(event) =>
                          setProductForm({
                            ...productForm,
                            type: event.target.value,
                          })
                        }
                      >
                        <option>Indoor</option>
                        <option>Outdoor</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-two-columns">
                    <div>
                      <label>Price (₹)</label>

                      <input
                        type="number"
                        min="1"
                        value={productForm.price}
                        onChange={(event) =>
                          setProductForm({
                            ...productForm,
                            price: event.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <label>Stock quantity</label>

                      <input
                        type="number"
                        min="0"
                        value={productForm.stock}
                        onChange={(event) =>
                          setProductForm({
                            ...productForm,
                            stock: event.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <label>Product description</label>

                  <textarea
                    rows="3"
                    value={productForm.description}
                    onChange={(event) =>
                      setProductForm({
                        ...productForm,
                        description: event.target.value,
                      })
                    }
                    placeholder="Describe the product..."
                    required
                  />

                  <label>Care instructions</label>

                  <textarea
                    rows="2"
                    value={productForm.care}
                    onChange={(event) =>
                      setProductForm({
                        ...productForm,
                        care: event.target.value,
                      })
                    }
                    placeholder="Enter care instructions..."
                    required
                  />

                  <label>Product image URL (optional)</label>

                  <input
                    type="url"
                    value={productForm.image}
                    onChange={(event) =>
                      setProductForm({
                        ...productForm,
                        image: event.target.value,
                      })
                    }
                    placeholder="https://example.com/plant.jpg"
                  />

                  <button className="button button-primary button-full">
                    + Add Product
                  </button>
                </form>
              </div>

              <div className="content-card vendor-instructions">
                <span className="vendor-illustration">🪴</span>
                <h3>Manage your nursery online</h3>

                <p>
                  Add accurate product information, maintain stock
                  availability, and make your products visible in
                  the customer shop.
                </p>

                <div className="booking-benefit">
                  <span>✓</span> Keep product stock updated
                </div>

                <div className="booking-benefit">
                  <span>✓</span> Display accurate care instructions
                </div>

                <div className="booking-benefit">
                  <span>✓</span> Monitor service requests
                </div>
              </div>
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Product Inventory</h2>
                  <p>Review and manage listed products.</p>
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td><strong>{product.name}</strong></td>
                        <td>{product.category}</td>
                        <td>{money(product.price)}</td>
                        <td>{product.stock}</td>
                        <td>
                          <button
                            className="button button-danger button-small"
                            onClick={() => deleteProduct(product.id)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Service Booking Requests</h2>
                  <p>Respond to customer gardening requests.</p>
                </div>
              </div>

              {bookings.length === 0 ? (
                <EmptyState
                  icon="📅"
                  title="No service requests"
                  description="New customer bookings will appear here."
                />
              ) : (
                <div className="booking-list">
                  {bookings.map((booking) => (
                    <div className="booking-row" key={booking.id}>
                      <div className="booking-row-icon">🌳</div>

                      <div className="booking-row-main">
                        <strong>{booking.service}</strong>
                        <small>
                          {booking.customer} · {booking.date} · {booking.time}
                        </small>
                        <small>{booking.address}</small>
                      </div>

                      <div className="booking-actions">
                        <StatusBadge status={booking.status} />

                        {booking.status === "Pending" && (
                          <>
                            <button
                              className="button button-primary button-small"
                              onClick={() =>
                                updateBookingStatus(
                                  booking.id,
                                  "Accepted"
                                )
                              }
                            >
                              Accept
                            </button>

                            <button
                              className="button button-danger button-small"
                              onClick={() =>
                                updateBookingStatus(
                                  booking.id,
                                  "Rejected"
                                )
                              }
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {booking.status === "Accepted" && (
                          <button
                            className="button button-outline button-small"
                            onClick={() =>
                              updateBookingStatus(
                                booking.id,
                                "Completed"
                              )
                            }
                          >
                            Mark completed
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ADMIN DASHBOARD */}
        {role === "Admin" && activeTab === "admin" && (
          <section className="section page-section">
            <div className="page-heading dashboard-page-heading">
              <div>
                <span className="eyebrow">PLATFORM MANAGEMENT</span>
                <h1>Admin Dashboard</h1>
                <p>
                  Monitor marketplace activity, vendors, orders,
                  and gardening services.
                </p>
              </div>

              <span className="dashboard-role">Administrator</span>
            </div>

            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <span>🛍️</span>
                <strong>{products.length}</strong>
                <small>Total products</small>
              </div>

              <div className="dashboard-stat">
                <span>📦</span>
                <strong>{allOrders}</strong>
                <small>Total orders</small>
              </div>

              <div className="dashboard-stat">
                <span>🌳</span>
                <strong>{bookings.length}</strong>
                <small>Service bookings</small>
              </div>

              <div className="dashboard-stat">
                <span>⏳</span>
                <strong>
                  {providers.filter(
                    (provider) => provider.status === "Pending"
                  ).length}
                </strong>
                <small>Pending approvals</small>
              </div>
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Vendor Verification</h2>
                  <p>Review nursery and gardener registration requests.</p>
                </div>
              </div>

              {providers.length === 0 ? (
                <EmptyState
                  icon="👥"
                  title="No registered providers"
                  description="New provider applications will appear here."
                />
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Provider</th>
                        <th>Email</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {providers.map((provider) => (
                        <tr key={provider.id}>
                          <td><strong>{provider.name}</strong></td>
                          <td>{provider.email}</td>
                          <td>{provider.type}</td>
                          <td>
                            <StatusBadge status={provider.status} />
                          </td>
                          <td>
                            {provider.status === "Pending" ? (
                              <div className="inline-actions">
                                <button
                                  className="button button-primary button-small"
                                  onClick={() =>
                                    updateProviderStatus(
                                      provider.id,
                                      "Approved"
                                    )
                                  }
                                >
                                  Approve
                                </button>

                                <button
                                  className="button button-danger button-small"
                                  onClick={() =>
                                    updateProviderStatus(
                                      provider.id,
                                      "Rejected"
                                    )
                                  }
                                >
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <span className="muted-text">
                                No action needed
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Platform Product Listings</h2>
                  <p>Monitor all available marketplace products.</p>
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td><strong>{product.name}</strong></td>
                        <td>{product.category}</td>
                        <td>{money(product.price)}</td>
                        <td>{product.stock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Order Monitoring</h2>
                  <p>Review product orders placed by customers.</p>
                </div>
              </div>

              {orders.length === 0 ? (
                <EmptyState
                  icon="📦"
                  title="No orders received"
                  description="Customer orders will appear here."
                />
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td><strong>{order.id}</strong></td>
                          <td>{order.customer}</td>
                          <td>{order.date}</td>
                          <td>{money(order.total)}</td>
                          <td>
                            <StatusBadge status={order.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="content-card">
              <div className="table-heading">
                <div>
                  <h2>Service Booking Monitoring</h2>
                  <p>Monitor customer service requests and their status.</p>
                </div>
              </div>

              {bookings.length === 0 ? (
                <EmptyState
                  icon="🌿"
                  title="No service requests"
                  description="Service bookings will appear here."
                />
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>Customer</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.id}>
                          <td><strong>{booking.id}</strong></td>
                          <td>{booking.customer}</td>
                          <td>{booking.service}</td>
                          <td>{booking.date}</td>
                          <td>
                            <StatusBadge status={booking.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">🌿 GreenNest</div>

            <p>
              Growing greener spaces, one plant and one garden at a time.
            </p>
          </div>

          <div className="footer-links">
            <button onClick={() => changeRole("Customer")}>
              Customer
            </button>

            <button onClick={() => goTo("shop")}>
              Shop
            </button>

            <button onClick={() => goTo("services")}>
              Services
            </button>

            <button onClick={() => setShowAuth(true)}>
              Join GreenNest
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} GreenNest. All rights reserved.
        </div>
      </footer>

      {/* SHOPPING CART */}
      {showCart && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowCart(false);
            }
          }}
        >
          <div className="cart-drawer">
            <div className="modal-heading">
              <div>
                <span className="eyebrow">YOUR SELECTION</span>
                <h2>Shopping Cart</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setShowCart(false)}
                aria-label="Close shopping cart"
              >
                ×
              </button>
            </div>

            {cartItems.length === 0 ? (
              <EmptyState
                icon="🛒"
                title="Your cart is empty"
                description="Explore our collection and add your favourite products."
              />
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-image">
                        <img src={item.image} alt={item.name} />
                      </div>

                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <small>{money(item.price)} each</small>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              updateCartQuantity(item.id, -1)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateCartQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <strong className="cart-item-total">
                        {money(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{money(cartTotal)}</strong>
                  </div>

                  <div>
                    <span>Delivery</span>
                    <strong>Calculated later</strong>
                  </div>

                  <div className="cart-grand-total">
                    <span>Estimated total</span>
                    <strong>{money(cartTotal)}</strong>
                  </div>

                  <button
                    className="button button-primary button-full"
                    onClick={handleCheckout}
                  >
                    Place Order →
                  </button>

                  <small>
                    This demonstration does not process online payments.
                  </small>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SIGN IN / REGISTRATION */}
      {showAuth && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowAuth(false);
            }
          }}
        >
          <div className="auth-modal">
            <div className="modal-heading">
              <div>
                <span className="eyebrow">WELCOME TO GRENNEST</span>
                <h2>Join our green community.</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setShowAuth(false)}
                aria-label="Close registration"
              >
                ×
              </button>
            </div>

            <p>
              Enter your details to continue with this frontend demo.
            </p>

            <form onSubmit={handleAuth}>
              <label>Full name</label>

              <input
                value={authForm.name}
                onChange={(event) =>
                  setAuthForm({
                    ...authForm,
                    name: event.target.value,
                  })
                }
                placeholder="Enter your name"
                required
              />

              <label>Email address</label>

              <input
                type="email"
                value={authForm.email}
                onChange={(event) =>
                  setAuthForm({
                    ...authForm,
                    email: event.target.value,
                  })
                }
                placeholder="Enter your email"
                required
              />

              <label>Continue as</label>

              <select
                value={authForm.role}
                onChange={(event) =>
                  setAuthForm({
                    ...authForm,
                    role: event.target.value,
                  })
                }
              >
                <option value="Customer">Customer</option>
                <option value="Vendor">Nursery / Gardener</option>
                <option value="Admin">Admin (Demo)</option>
              </select>

              <button className="button button-primary button-full">
                Continue →
              </button>
            </form>

            <small className="form-note">
              Demo registration only. No password or secure account
              authentication is implemented.
            </small>
          </div>
        </div>
      )}

      {/* TOAST MESSAGE */}
      {toast && (
        <div className="toast-message" role="status">
          <span>✓</span> {toast}
        </div>
      )}
    </div>
  );
}