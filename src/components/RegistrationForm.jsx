import { useEffect, useMemo, useState } from "react";

const workshopOptions = [
  "Effective Communication",
  "Project Leadership",
  "Time Management",
  "Digital Collaboration",
];

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [workshop, setWorkshop] = useState(workshopOptions[0]);
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const stored = window.localStorage.getItem("workshopParticipants");
    if (stored) {
      try {
        setParticipants(JSON.parse(stored));
      } catch (error) {
        console.error("Unable to parse stored participants", error);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      "workshopParticipants",
      JSON.stringify(participants)
    );
  }, [participants]);

  const normalizedEmail = email.trim().toLowerCase();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
  const trimmedName = name.trim();
  const isFormComplete = trimmedName && isEmailValid && workshop;

  const registrationCount = participants.length;
  const totalByWorkshop = useMemo(() => {
    return participants.reduce((acc, participant) => {
      acc[participant.workshop] = (acc[participant.workshop] || 0) + 1;
      return acc;
    }, {});
  }, [participants]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isFormComplete) {
      setMessage({ text: "Please complete all required fields with a valid email.", type: "error" });
      return;
    }

    if (participants.some((participant) => participant.email === normalizedEmail)) {
      setMessage({ text: "This email has already been registered.", type: "warning" });
      return;
    }

    const newParticipant = {
      name: trimmedName,
      email: normalizedEmail,
      organization: organization.trim(),
      workshop,
      registeredAt: new Date().toLocaleString(),
    };

    setParticipants((current) => [...current, newParticipant]);
    setMessage({ text: "Registration confirmed. A confirmation message has been generated.", type: "success" });
    setName("");
    setEmail("");
    setOrganization("");
    setWorkshop(workshopOptions[0]);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <h3 className={`status-message ${message.type}`}>
        {message.text}
      </h3>

      <h2>Participants</h2>

      <ul>
        {participants.map((person, index) => (
          <li key={index}>
            {person.name} - {person.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RegistrationForm;