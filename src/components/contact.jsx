function ContactList({ contacts }) {
  return (
    <div className="card">
      <h2>Contacts</h2>
      {contacts.map((c) => (
        <div key={c.id} className="item">
          <b>{c.name}</b> – {c.email}
          <div>{c.phone}</div>
        </div>
      ))}
    </div>
  );
}

export default ContactList;
