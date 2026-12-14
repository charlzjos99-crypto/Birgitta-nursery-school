import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import ManageUsers from "./ManageUsers";

export default function App() {
  const [session, setSession] = useState(null);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setRole("");
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setRole("");
      return;
    }

    supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .single()
      .then(({ data }) => setRole(data?.role || ""));
  }, [session]);

  if (loading) return <p>Inafungua mfumo...</p>;

  return (
    <main>
      <header>
        <h1>Birgitta Nursery School</h1>
        <p>MFUMO WA USIMAMIZI WA SHULE</p>
      </header>

      {!session ? (
        <Login />
      ) : (
        <>
          <section className="card">
            <h2>Karibu kwenye mfumo</h2>
            <p>{session.user.email}</p>
            <p>Cheo: {role || "Inapakia..."}</p>
            <button onClick={() => supabase.auth.signOut()}>
              Toka
            </button>
          </section>

          {role === "admin" && <ManageUsers />}
          {role === "accountant" && <h2>Sehemu ya Mhasibu</h2>}
          {role === "teacher" && <h2>Sehemu ya Mwalimu</h2>}
        </>
      )}
    </main>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function login(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setMessage(error ? error.message : "Umeingia.");
  }

  return (
    <section className="card">
      <h2>Ingia kwenye mfumo</h2>
      <form onSubmit={login}>
        <input
          type="email"
          placeholder="Barua pepe"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Ingia</button>
      </form>
      <p>{message}</p>
    </section>
  );
}
