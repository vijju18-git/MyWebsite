import { useState } from "react";
import { useDispatch } from "react-redux";
import { userLogin } from "../redux/slices/userSlice";
import { useRouter } from "next/router";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      name: name || "User",
      email,
    };

    dispatch(userLogin(userData));
    localStorage.setItem("user", JSON.stringify(userData));

    router.push("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* IMAGE */}
        <div style={styles.imageBox}>
          <img
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
            alt="food"
            style={styles.image}
          />
        </div>

        {/* TOGGLE */}
        <div style={styles.tabs}>
          <span
            onClick={() => setIsLogin(true)}
            style={{
              ...styles.tab,
              borderBottom: isLogin ? "3px solid #ff6b35" : "none",
              color: isLogin ? "#ff6b35" : "#999",
            }}
          >
            Sign In
          </span>

          <span
            onClick={() => setIsLogin(false)}
            style={{
              ...styles.tab,
              borderBottom: !isLogin ? "3px solid #ff6b35" : "none",
              color: !isLogin ? "#ff6b35" : "#999",
            }}
          >
            Sign Up
          </span>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
              required
            />
          )}

          <input
            type="email"
            placeholder="E-mail address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* OR */}
        <div style={styles.or}>OR</div>

        {/* SOCIAL ICONS */}
        <div style={styles.social}>
          <div style={styles.icon}>G</div>
          <div style={styles.icon}>F</div>
          <div style={styles.icon}>T</div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #fff5f0, #ffe6d9)",
  },

  card: {
    width: "380px",
    background: "white",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  imageBox: {
    marginBottom: "20px",
  },

  image: {
    width: "100%",
    borderRadius: "15px",
  },

  tabs: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    marginBottom: "20px",
    fontWeight: "600",
    cursor: "pointer",
  },

  tab: {
    paddingBottom: "5px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    padding: "12px",
    borderRadius: "30px",
    border: "none",
    background: "#ff6b35",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },

  or: {
    margin: "20px 0",
    color: "#999",
    fontSize: "14px",
  },

  social: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  icon: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#f2f2f2",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "600",
    cursor: "pointer",
  },
};