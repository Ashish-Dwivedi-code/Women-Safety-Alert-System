import { useEffect, useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import "./ManageContacts.css";

const ManageContacts = () => {

    const [contacts, setContacts] = useState([]);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const fetchContacts = async () => {

    try {

        const res = await api.get("/users/trusted-contacts");

        console.log(res.data);

        setContacts(res.data.data);

    } catch (error) {

        console.log(error);

    }

};

    useEffect(() => {

        fetchContacts();

    }, []);

    const addContact = async () => {

        if (!name || !phone) {

            toast.error("All fields are required");

            return;
        }

        if (contacts.length >= 5) {

            toast.error("Maximum 5 trusted contacts allowed");

            return;
        }

        try {

            setLoading(true);

            await api.post(
                "/users/trusted-contacts",
                {
                    trustedContacts: [
                        {
                            name,
                            phone
                        }
                    ]
                }
            );

            toast.success("Contact Added");

            setName("");
            setPhone("");

            fetchContacts();

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Error"
            );

        } finally {

            setLoading(false);

        }

    };

    const deleteContact = async (id) => {

        if (!window.confirm("Delete this contact?"))
            return;

        try {

            await api.delete(
                `/users/trusted-contacts/${id}`
            );

            toast.success("Deleted");

            fetchContacts();

        } catch (error) {

            toast.error("Delete failed");

        }

    };

    const updateContact = async () => {

    if (!name || !phone) {

        toast.error("All fields are required");
        return;

    }

    try {

        setLoading(true);

        await api.patch(
            `/users/trusted-contacts/${editingId}`,
            {
                name,
                phone
            }
        );

        toast.success("Contact Updated");

        setEditingId(null);
        setName("");
        setPhone("");

        fetchContacts();

    } catch (error) {

        toast.error(
            error.response?.data?.message ||
            "Update Failed"
        );

    } finally {

        setLoading(false);

    }

};

    return (

        <div className="mc-container">

            <div className="mc-header">

                <div>

                    <h1>Trusted Contacts</h1>

                    <p>
                        Manage people who receive SOS alerts.
                    </p>

                </div>

                <div className="mc-count">

                    {contacts.length}/5

                </div>

            </div>

            <div className="mc-progress">

                <div
                    className="mc-progress-fill"
                    style={{
                        width:
                            `${contacts.length * 20}%`
                    }}
                />

            </div>

            <div className="mc-add-card">

                    <input
                        type="text"
                        placeholder="Contact Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <button
                        disabled={loading}
                        onClick={
                            editingId
                                ? updateContact
                                : addContact
                        }
                    >
                        {loading
                            ? "Please Wait..."
                            : editingId
                            ? "Update Contact"
                            : "Add Contact"}
                    </button>

                    {editingId && (

                        <button
                            className="mc-cancel"
                            onClick={() => {

                                setEditingId(null);
                                setName("");
                                setPhone("");

                            }}
                        >
                            Cancel
                        </button>

                    )}

                </div>

            <div className="mc-grid">

                {contacts.map((contact) => (

                    <div
                        className="mc-card"
                        key={contact._id}
                    >

                        <div className="mc-avatar">

                            {contact.name
                                .charAt(0)
                                .toUpperCase()}

                        </div>

                        <div className="mc-info">

                            <h3>
                                {contact.name}
                            </h3>

                            <p>
                                {contact.phone}
                            </p>

                        </div>

                        <button
                            className="mc-edit"
                            onClick={() => {
                                setEditingId(contact._id);
                                setName(contact.name);
                                setPhone(contact.phone);
                            }}
                        >
                            Edit
                        </button>

                        <button
                            className="mc-delete"
                            onClick={() =>
                                deleteContact(contact._id)
                            }
                        >

                            Delete

                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

};

export default ManageContacts;