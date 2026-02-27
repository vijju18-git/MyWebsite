import Link from "next/link";

export default function Home() {
  return (
    <div style={styles.container}>
      
      {/* HERO SECTION */}
      <section style={styles.hero}>
        
        {/* LEFT CONTENT */}
        <div style={styles.left}>
          <h1 style={styles.heading}>
            It’s Not Just Food, <br />
            <span style={styles.highlight}>It’s an Experience.</span>
          </h1>

          <p style={styles.subtext}>
            Discover the most delicious meals crafted specially for you.
            Fresh ingredients. Premium taste. Fast delivery.
          </p>

          <div style={styles.buttonGroup}>
            <Link href="/explore">
              <a style={styles.primaryBtn}>Explore Menu</a>
            </Link>

            <Link href="/cart">
              <a style={styles.secondaryBtn}>View Cart</a>
            </Link>
          </div>

          {/* Small Cards */}
          <div style={styles.cardRow}>
            <div style={styles.smallCard}>
              ⭐ 4.8 Rating
            </div>
            <div style={styles.smallCard}>
              🚀 Fast Delivery
            </div>
            <div style={styles.smallCard}>
              🍽️ 100+ Dishes
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div style={styles.right}>
          <div style={styles.circle}></div>

          <img
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
            alt="food"
            style={styles.image}
          />
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    background: "#f8f9fb",
    minHeight: "100vh",
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "80px 80px",
    gap: "40px",
  },

  left: {
    flex: 1,
  },

  heading: {
    fontSize: "48px",
    fontWeight: "700",
    lineHeight: "1.2",
    marginBottom: "20px",
  },

  highlight: {
    color: "#ff6b35",
  },

  subtext: {
    color: "#666",
    fontSize: "16px",
    marginBottom: "30px",
    maxWidth: "500px",
  },

  buttonGroup: {
    display: "flex",
    gap: "20px",
    marginBottom: "40px",
  },

  primaryBtn: {
    padding: "14px 28px",
    background: "#ff6b35",
    color: "white",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "600",
    boxShadow: "0 10px 20px rgba(255,107,53,0.3)",
  },

  secondaryBtn: {
    padding: "14px 28px",
    border: "2px solid #ff6b35",
    color: "#ff6b35",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "600",
  },

  cardRow: {
    display: "flex",
    gap: "20px",
  },

  smallCard: {
    background: "white",
    padding: "15px 20px",
    borderRadius: "15px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
    fontWeight: "500",
  },

  right: {
    flex: 1,
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  circle: {
    width: "420px",
    height: "420px",
    background: "#ffe6d9",
    borderRadius: "50%",
    position: "absolute",
  },

  image: {
    width: "380px",
    borderRadius: "20px",
    position: "relative",
    zIndex: 2,
    boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
  },
};