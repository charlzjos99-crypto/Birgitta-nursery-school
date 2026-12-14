
import React, { useEffect, useState } from "react";

export default function ManageUsers({ supabase, role }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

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
    } catch (error) {
      setMessage("Imeshindikana kupata watumiaji: " + error.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (role === "admin") loadUsers();
  }, [role]);

  function changeField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function saveUser(e) {
    e.preventDefault();
    setMessage("");

    try {
      if (editing) {
        await request("update", {
          id: editing,
          full_name: form.full_name,
          phone: form.phone,
          email: form.email,
          role: form.role
        });
        setMessage("Taarifa zimehaririwa vizuri.");
      } else {
        await request("create", form);
        setMessage("Mtumiaji ameongezwa vizuri.");
      }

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
    if (!window.confirm("Una uhakika unataka kufuta mtumiaji huyu?")) {
      return;
    }

    try {
      await request("delete", { id });
      setMessage("Mtumiaji amefutwa.");
      await loadUsers();
    } catch (error) {
      setMessage("Imeshindikana kufuta: " + error.message);
    }
  }

  if (role !== "admin") {
    return <p>Huna ruhusa ya kusimamia watumiaji.</p>;
  }

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "auto" }}>
      <h2>Usimamizi wa Watumiaji</h2>
      <p>Birgitta Nursery School</p>

      {message && (
        <p style={{ padding: 10, background: "#e8f5e9" }}>
          {message}
        </p>
      )}

      <h3>{editing ? "Hariri Mtumiaji" : "Ongeza Mtumiaji Mpya"}</h3>

      <form onSubmit={saveUser}>
        <input
          name="full_name"
          placeholder="Jina kamili"
          value={form.full_name}
          onChange={changeField}
          required
        />

        <input
          name="phone"
          placeholder="Namba ya simu"
          value={form.phone}
          onChange={changeField}
        />

        <input
          name="email"
          type="email"
          placeholder="Barua pepe"
          value={form.email}
          onChange={changeField}
          required
        />

        {!editing && (
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={changeField}
            required
            minLength={8}
          />
        )}

        <select
          name="role"
          value={form.role}
          onChange={changeField}
        >
          <option value="admin">Admin</option>
          <option value="accountant">Accountant</option>
          <option value="teacher">Teacher</option>
        </select>

        <button type="submit">
          {editing ? "Hifadhi Mabadiliko" : "Ongeza Mtumiaji"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setForm({
                full_name: "",
                phone: "",
                email: "",
                password: "",
                role: "teacher"
              });
            }}
          >
            Ghairi
          </button>
        )}
      </form>

      <hr />

      <h3>Orodha ya Watumiaji</h3>

      <button onClick={loadUsers}>Refresh</button>

      {loading ? (
        <p>Inapakia taarifa...</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Jina</th>
                <th>Simu</th>
                <th>Email</th>
                <th>Role</th>
                <th>Vitendo</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.full_name}</td>
                  <td>{user.phone}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <button onClick={() => editUser(user)}>
                      Hariri
                    </button>

                    <button onClick={() => deleteUser(user.id)}>
                      Futa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
