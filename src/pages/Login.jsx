import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    nav("/");
  };

  return (
    <div className="page">
      <h2>Login</h2>
      <form onSubmit={submit} className="form">
        <input placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button>Login</button>
      </form>
    </div>
  );
}