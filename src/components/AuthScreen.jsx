import React from "react";

export default function AuthScreen({ mode, form, onBack, onModeChange, onSubmit, onFormChange }) {
  const isRegister = mode === "register";

  return (
    <main className="forest-auth-screen">
      <section className="auth-card-dark">
        <div className="back">
        <button className="back-button" onClick={onBack} aria-label="Back">‹</button>
        </div>
        <h1 className="auth-title">{isRegister ? "Register To EcoTech" : "Login To EcoTech"}</h1>
        <form onSubmit={onSubmit}>
          <label>
            Name
            <input placeholder="Name..." value={form.name} onChange={(e) => onFormChange({ ...form, name: e.target.value })} />
          </label>
          {isRegister && (
            <label>
              Email
              <input type="email" placeholder="Email..." value={form.email} onChange={(e) => onFormChange({ ...form, email: e.target.value })} />
            </label>
          )}
          <label>
            Password
            <input type="password" placeholder="Password..." value={form.password} onChange={(e) => onFormChange({ ...form, password: e.target.value })} />
          </label>
          {isRegister && (
            <label>
              Re-Password
              <input type="password" placeholder="Re-Password..." value={form.confirmPassword} onChange={(e) => onFormChange({ ...form, confirmPassword: e.target.value })} />
            </label>
          )}
          <button className="white-button" type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? "Already have an account ?" : "If you don't have an account ?"}
          <button type="button" onClick={() => onModeChange(isRegister ? "login" : "register")}>{isRegister ? "Login Here" : "Register Here"}</button>
        </p>
      </section>
    </main>
  );
}
