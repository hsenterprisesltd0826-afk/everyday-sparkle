
const categories = [
  "Earrings",
  "Necklaces",
  "Bracelets",
  "Rings"
];

const products = [
  { name: "Elegant Gold Earrings", price: "₹499", tag: "BESTSELLER" },
  { name: "Classic Pendant", price: "₹699", tag: "NEW ARRIVAL" },
  { name: "Everyday Bracelet", price: "₹599", tag: "TRENDING" },
  { name: "Premium Ring", price: "₹399", tag: "POPULAR" }
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        FREE SHIPPING ON SELECTED ORDERS
      </div>

      <header className="navbar">
        <h2>ZV PRODUCTS</h2>
        <nav>
          <a href="/">HOME</a>
          <a href="#collections">COLLECTIONS</a>
          <a href="#products">SHOP</a>
          <a href="#footer">CONTACT</a>
        </nav>
        <a href="#products">BAG (0)</a>
      </header>

      <section className="hero">
        <p>THE ART OF EVERYDAY ELEGANCE</p>
        <h1>Everyday Sparkle</h1>
        <h3>Jewellery that tells your story.</h3>
        <a className="shop-button" href="#products">
          SHOP COLLECTION
        </a>
      </section>

      <section id="collections" className="section">
        <p className="eyebrow">EXPLORE OUR WORLD</p>
        <h2>Shop By Category</h2>
        <div className="category-grid">
          {categories.map((item) => (
            <a href="#products" className="category-card" key={item}>
              {item}
              <span>EXPLORE →</span>
            </a>
          ))}
        </div>
      </section>

      <section id="products" className="section products">
        <p className="eyebrow">CURATED FOR YOU</p>
        <h2>Our Featured Collection</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.name}>
              <div className="product-placeholder">
                <span>{product.tag}</span>
                <div>✧</div>
              </div>
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="story">
        <p>THE ZV PRODUCTS EXPERIENCE</p>
        <h2>Make Every Day Shine.</h2>
        <p>Discover jewellery made for your special everyday moments.</p>
      </section>

      <footer id="footer">
        <h2>ZV PRODUCTS</h2>
        <p>Everyday Sparkle. Everyday Elegance.</p>
        <p>© 2026 ZV PRODUCTS</p>
      </footer>
    </main>
  );
}
