import React, { useRef, useState, useEffect } from "react";

const EventRSVPForm: React.FC = () => {
  const infoRef = useRef<HTMLDivElement | null>(null);

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [numberOfAttendees, setNumberOfAttendees] = useState<string>("");
  const [dietaryPreferences, setDietaryPreferences] = useState<string>("");
  const [guest, setGuest] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    if (submitted && infoRef.current) {
      infoRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  return (
    <div className="form-wrap">
      <h2>Event RSVP Form</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            required
            placeholder="Your Name"
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)
            }
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            required
            placeholder="Your Email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
          />
        </label>
        <label>
          Number of Attendees:
          <input
            type="number"
            min="1"
            required
            placeholder="Number of Attendees"
            value={numberOfAttendees}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNumberOfAttendees(e.target.value)
            }
          />
        </label>
        <label>
          Dietary Preferences:
          <input
            type="text"
            placeholder="Dietary Preferences (Optional)"
            value={dietaryPreferences}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setDietaryPreferences(e.target.value)
            }
          />
        </label>
        <label>
          Bringing additinal guests?
          <input
            type="checkbox"
            checked={guest}
            onChange={() => setGuest(!guest)}
          />
        </label>
        <button className="submit-btn">Submit RSVP</button>
      </form>
      {submitted && (
        <div className="confirmation" ref={infoRef}>
          <h3>RSVP Submitted!</h3>
          <p>
            <strong>Name: </strong>
            {name}
          </p>
          <p>
            <strong>Email: </strong>
            {email}
          </p>
          <p>
            <strong>Number of attendees: </strong>
            {numberOfAttendees}
          </p>
          <p>
            <strong>Dietary preferences: </strong>
            {dietaryPreferences.length ? dietaryPreferences : "None"}
          </p>
          <p>
            <strong>Bringing additional guests: </strong>
            {guest ? "Yes" : "No"}
          </p>
        </div>
      )}
    </div>
  );
};

export default EventRSVPForm;
