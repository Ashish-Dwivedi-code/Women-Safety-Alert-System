import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./TrustedContacts.css";

const TrustedContacts = () => {
  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await api.get("/users/trusted-contacts");
      setContacts(res.data.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="tc-card">
      <div className="tc-header">
        <h2>Trusted Contacts</h2>
        <span className="tc-count">{contacts.length}/5</span>
      </div>

      {contacts.length === 0 ? (
        <div className="tc-empty">
          <p>No trusted contacts added.</p>
          <button onClick={() => navigate("/manage-contacts")}>
            Add Contacts
          </button>
        </div>
      ) : (
        <>
          <div className="tc-list">
            {contacts.slice(0, 3).map((contact) => (
              <div className="tc-item" key={contact._id}>
                <div className="tc-avatar">
                  {contact.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4>{contact.name}</h4>
                  <p>{contact.phone}</p>
                </div>
              </div>
            ))}
          </div>

          {contacts.length > 3 && (
            <p className="tc-more">
              +{contacts.length - 3} more contacts
            </p>
          )}

          <button
            className="tc-manage-btn"
            onClick={() => navigate("/manage-contacts")}
          >
            Manage Contacts →
          </button>
        </>
      )}
    </div>
  );
};

export default TrustedContacts;