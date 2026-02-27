import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  console.log("Button clicked");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Password:", password);
  console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
      { name, email, password }
    );

    console.log("Server Response:", res.data);

    alert("Registration Successful!");
    router.push("/login");

  } catch (error) {
    console.log("Error:", error);
    alert("Registration Failed");
  }
};
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input type="text" required onChange={(e) => setName(e.target.value)} />
            <label>Name</label>
          </div>

          <div className="input-group">
            <input type="email" required onChange={(e) => setEmail(e.target.value)} />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input type="password" required onChange={(e) => setPassword(e.target.value)} />
            <label>Password</label>
          </div>

          <div className="input-group">
            <input type="password" required onChange={(e) => setConfirmPassword(e.target.value)} />
            <label>Confirm Password</label>
          </div>

          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account?{" "}
          <Link href="/login">Login</Link>
        </p>
      </div>

      <style jsx>{`
        .auth-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0f172a, #111827);
        }

        .auth-card {
          width: 380px;
          padding: 40px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 15px;
          box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
          color: white;
        }

        h2 {
          text-align: center;
          margin-bottom: 30px;
          color: #4ade80;
        }

        .input-group {
          position: relative;
          margin-bottom: 25px;
        }

        .input-group input {
          width: 100%;
          padding: 12px;
          border: 1px solid #4ade80;
          border-radius: 8px;
          background: transparent;
          color: white;
          outline: none;
        }

        .input-group label {
          position: absolute;
          top: 12px;
          left: 12px;
          color: #9ca3af;
          pointer-events: none;
          transition: 0.3s;
        }

        .input-group input:focus + label,
        .input-group input:valid + label {
          top: -10px;
          left: 10px;
          font-size: 12px;
          color: #4ade80;
          background: #111827;
          padding: 0 5px;
        }

        button {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(90deg, #22c55e, #16a34a);
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: scale(1.05);
        }

        p {
          margin-top: 20px;
          text-align: center;
        }

        a {
          color: #4ade80;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}