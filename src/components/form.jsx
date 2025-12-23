import { useState } from "react";
import API from "../service/api";

function ContactForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("Name and Email required");
      return;
    }

    await API.post("/contacts", form);
    setForm({ name: "", email: "", phone: "", message: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Contact</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} />
      <button>Add</button>
    </form>
  );
}

export default ContactForm;
