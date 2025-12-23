import { useEffect, useState } from "react";
import API from "./service/api";
import ContactForm from "./components/form";
import ContactList from "./components/contact";
import "./index.css";

function App() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await API.get("/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="container">
      <h1>Contact Management</h1>
      <ContactForm refresh={fetchContacts} />
      <ContactList contacts={contacts} />
    </div>
  );
}

export default App;
