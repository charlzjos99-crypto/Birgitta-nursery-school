import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    password: "",
    role: "teacher"
  });

  async function request(action, extra = {}) {
    const { data, error } = await supabase.functions.invoke(
      "manage-users",
      { body: { action, ...extra } }
    );

    if (error) throw error;
    if (data?.error) throw new Error(data.error);
    return data;
  }

  async function loadUsers() {
    setLoading(true);
    try {
      const data = await request("list");
      setUsers(data.users || []);
      setMessage("");
    } catch (error) {
      setMessage("Hitilafu: " + error.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function saveUser(e) {
    e.preventDefault();
    setMessage("Inahifadhi...");

    try {
      if (editing) {
        await request("update", {
          id: editing,
          full_name: form.full_name,
          phone: form.phone,
          email: form.email,
          role: form.role
        });
      } else {
        await request("create", form);
      }

      setMessage("Imefanikiwa kuhifadhi taarifa.");
      setEditing(null);
      setForm({
        full_name: "",
        phone: "",
        email: "",
        password: "",
        role: "teacher"
      });
      await loadUsers();
    } catch (error) {
      setMessage("Hitilafu: " + error.message);
    }
  }

  function editUser(user) {
    setEditing(user.id);
    setForm({
      full_name: user.full_name || "",
      phone: user.phone || "",
      email: user.email || "",
      password: "",
      role: user.role || "teacher"
    });
  }

  async function deleteUser(id) {
    if (!window.confirm("Una uhakika wa kufuta mtumiaji?")) return;

    try {
      await request("delete", { id });
      setMessage("Mtumiaji amefutwa.");
      await loadUsers();
    } catch (error) {
      setMessage("Hitilafu: " + error.message);
    }
  }

  return (
    <div className="card">
      <h2>Usimamizi wa Watumiaji</h2>

      {message && <p>{message}</p>}

      <form onSubmit={saveUser}>
        <input
          placeholder="Jina kamili"
          value={form.full_name}
          onChange={e => setForm({...form, full_name:e.target.value})}
          required
        />

        <input
          placeholder="Namba ya simu"
          value={form.phone}
          onChange={e => setForm({...form, phone:e.target.value})}
        />

        <input
          type="email"
          placeholder="Barua pepe"
          value={form.email}
          onChange={e => setForm({...form, email:e.target.value})}
          required
        />

        {!editing && (
          <input
            type="password"
            placeholder="Password (angalau herufi 8)"
            value={form.password}
            onChange={e => setForm({...form, password:e.target.value})}
            minLength={8}
            required
          />
        )}

        <select
          value={form.role}
          onChange={e => setForm({...form, role:e.target.value})}
        >
          <option value="admin">Admin</option>
          <option value="accountant">Accountant</option>
          <option value="teacher">Teacher</option>
        </select>

        <button type="submit">
          {editing ? "Hifadhi Mabadiliko" : "Ongeza Mtumiaji"}
        </button>
      </form>

      <hr />

      <h3>Orodha ya Watumiaji</h3>

      <button onClick={loadUsers}>Refresh</button>

      {loading ? (
        <p>Inapakia...</p>
      ) : (
        users.map(user => (
          <div className="card" key={user.id}>
            <strong>{user.full_name}</strong>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>Cheo: {user.role}</p>

            <button onClick={() => editUser(user)}>
              Hariri
            </button>

            <button onClick={() => deleteUser(user.id)}>
              Futa
            </button>
          </div>
        ))
      )}
    </div>
  );
}
