import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { userLogout } from "../../redux/slices/userSlice";
import { useRouter } from "next/router";

export default function Navbar() {
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(userLogout());
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <nav style={styles.nav}>
      {/* LOGO */}
      <Link href="/">
        <a style={styles.logo}>🍽️ Ammu</a>
      </Link>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <Link href="/">
          <a style={styles.link}>Home</a>
        </Link>

        <Link href="/explore">
          <a style={styles.link}>Explore</a>
        </Link>

        <Link href="/cart">
          <a style={styles.link}>
            🛒 Cart ({cart.length})
          </a>
        </Link>

        {user ? (
          <>
            <span style={styles.hello}>Hello, {user.name}</span>

            <button onClick={handleLogout} style={styles.logout}>
              Logout
            </button>
          </>
        ) : (
          <Link href="/login">
            <a style={styles.login}>Login</a>
          </Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "white",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logo: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#ff6b35",
    textDecoration: "none",
  },

  right: {
    display: "flex",
    gap: "25px",
    alignItems: "center",
  },

  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
  },

  hello: {
    fontWeight: "500",
    color: "#333",
  },

  login: {
    textDecoration: "none",
    padding: "8px 16px",
    background: "#ff6b35",
    borderRadius: "8px",
    color: "white",
    fontWeight: "500",
  },

  logout: {
    padding: "8px 16px",
    background: "#ff6b35",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "500",
    cursor: "pointer",
  },
};