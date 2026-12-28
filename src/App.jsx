
import emailjs from "@emailjs/browser";
import { useState, useEffect } from "react";
import "./App.css";

// ==========================================
// WEDDING DETAILS
// ==========================================

const wedding = {
  bride: "Jacinta",
  groom: "Emanuele",
  date: "18 June 2027",
  time: "5:00 PM",
  venue: "Circolo Ufficiali",
  location: "Piazza Sant’Oliva 25, 90141, Palermo, Italy",
  dateISO: "2027-06-18T17:00:00+02:00",
};

// ==========================================
// EMAILJS CONFIGURATION
// ==========================================

const EMAILJS_SERVICE_ID = "service_ozg4zg6";
const EMAILJS_TEMPLATE_ID = "template_y31yv3s";
const EMAILJS_PUBLIC_KEY = "FJcVke9nDlemN2dIW";

// ==========================================
// COUNTDOWN HELPER
// ==========================================

const getCountdown = () => {
  const difference =
    new Date(wedding.dateISO).getTime() - Date.now();

  const remaining = Math.max(0, difference);

  return {
    days: Math.floor(remaining / (1000 * 60 * 60 * 24)),
    hours: Math.floor((remaining / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((remaining / (1000 * 60)) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  };
};

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
  // Envelope state
  const [opened, setOpened] = useState(false);

  // Countdown state
  const [timeLeft, setTimeLeft] = useState(getCountdown);

  // RSVP states
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState("");

  // ========================================
  // UPDATE COUNTDOWN EVERY SECOND
  // ========================================

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // ========================================
  // HANDLE RSVP SUBMISSION
  // ========================================

  const handleRSVP = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    setSending(true);
    setSubmitted(false);
    setEmailError("");

    const formData = new FormData(form);

    const templateParams = {
      guestName: formData.get("guestName").trim(),
      guestEmail: formData.get("guestEmail").trim(),
      attendance: formData.get("attendance"),
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      // Only show success after EmailJS confirms sending
      setSubmitted(true);

      // Clear the form after successful submission
      form.reset();

    } catch (error) {
      console.error("RSVP email error:", error);

      setEmailError(
        "Your RSVP could not be sent. Please check your connection and try again."
      );

    } finally {
      setSending(false);
    }
  };

  // ========================================
  // COUNTDOWN DISPLAY ITEMS
  // ========================================

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  // ========================================
  // PAGE CONTENT
  // ========================================

  return (
    <main className="wedding-website">

      {/* ======================================
          OPENING BURGUNDY ENVELOPE
      ====================================== */}

      {!opened ? (

        <section className="envelope-screen">

          <div className="envelope-wrapper">

            <div className="envelope">

              <div className="envelope-back" />

              <div className="envelope-letter">

                <p>YOU ARE INVITED</p>

                <h2>
                  {wedding.bride} & {wedding.groom}
                </h2>

              </div>

              <div className="envelope-flap" />

              <div className="envelope-front" />

              <button
                className="wax-seal"
                onClick={() => setOpened(true)}
                aria-label="Open wedding invitation"
                type="button"
              >
                J <span>&</span> E
              </button>

            </div>

          </div>

          <p className="envelope-caption">
            A SPECIAL INVITATION AWAITS YOU
          </p>

          <p className="envelope-instruction">
            Click the seal to open
          </p>

        </section>

      ) : (

        /* ======================================
           MAIN WEDDING INVITATION
        ====================================== */

        <div className="invitation-content">

          {/* ====================================
              HERO / GLASS INVITATION
          ==================================== */}

          <section className="glass-invitation">

            <div className="glass-card">

              <p className="eyebrow">
                TOGETHER WITH THEIR FAMILIES
              </p>

              <h1 className="couple-names">

                {wedding.bride}

                <span>&</span>

                {wedding.groom}

              </h1>

              <div className="gold-line" />

              <p className="invitation-text">
                Joyfully invite you to celebrate
                their wedding.
              </p>

              <p className="wedding-date">
                {wedding.date}
              </p>

              <p className="wedding-time">
                {wedding.time}
              </p>

              <div className="venue">

                <strong>{wedding.venue}</strong>

                <p>{wedding.location}</p>

              </div>

              <p className="reception">
                Reception to follow
              </p>

            </div>

          </section>

          {/* ====================================
              COUNTDOWN
          ==================================== */}

          <section className="countdown section">

            <p className="eyebrow">
              THE COUNTDOWN BEGINS
            </p>

            <h2>Until Forever</h2>

            <p className="section-description">
              Every second brings us closer to forever.
            </p>

            <div className="countdown-grid">

              {countdownItems.map((item) => (

                <div
                  className="countdown-item"
                  key={item.label}
                >

                  <strong>
                    {String(item.value).padStart(2, "0")}
                  </strong>

                  <span>{item.label}</span>

                </div>

              ))}

            </div>

          </section>

          {/* ====================================
              COUPLE'S MESSAGE
          ==================================== */}

          <section className="story section">

            <p className="eyebrow">
              A NOTE FROM THE COUPLE
            </p>

            <h2>Love, Laughter & Forever</h2>

            <div className="gold-line" />

            <p>
              We are delighted to share this special
              milestone with the people who mean the
              most to us.

              Your presence will make our celebration
              even more meaningful, and we cannot wait
              to create beautiful memories together.
            </p>

          </section>

          {/* ====================================
              RSVP SECTION
          ==================================== */}

          <section className="rsvp section">

            <p className="eyebrow">
              KINDLY RESPOND
            </p>

            <h2>Will You Join Us?</h2>

            <p className="section-description">
              Kindly let us know whether you will
              celebrate this special day with us.
            </p>

            {submitted ? (

              <div
                className="success-message"
                role="status"
                aria-live="polite"
              >

                <h3>Thank You!</h3>

                <p>
                  Your RSVP has been sent successfully.
                  We look forward to celebrating with you.
                </p>

              </div>

            ) : (

              <form
                className="rsvp-form"
                onSubmit={handleRSVP}
              >

                {/* GUEST NAME */}

                <div className="form-group">

                  <label htmlFor="guestName">
                    Full Name
                  </label>

                  <input
                    id="guestName"
                    type="text"
                    name="guestName"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />

                </div>

                {/* GUEST EMAIL */}

                <div className="form-group">

                  <label htmlFor="guestEmail">
                    Email Address
                  </label>

                  <input
                    id="guestEmail"
                    type="email"
                    name="guestEmail"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                  />

                </div>

                {/* ATTENDANCE */}

                <div className="form-group">

                  <label htmlFor="attendance">
                    Will You Attend?
                  </label>

                  <select
                    id="attendance"
                    name="attendance"
                    defaultValue=""
                    required
                  >

                    <option value="" disabled>
                      Select your response
                    </option>

                    <option value="Joyfully accepts">
                      Joyfully accepts
                    </option>

                    <option value="Regretfully declines">
                      Regretfully declines
                    </option>

                  </select>

                </div>

                {/* ERROR MESSAGE */}

                {emailError && (

                  <p
                    className="error-message"
                    role="alert"
                  >
                    {emailError}
                  </p>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  className="rsvp-button"
                  type="submit"
                  disabled={sending}
                >

                  {sending
                    ? "Sending RSVP..."
                    : "Send RSVP"}

                </button>

              </form>

            )}

          </section>

          {/* ====================================
              FOOTER
          ==================================== */}

          <footer className="wedding-footer">

            <h2>
              {wedding.bride} & {wedding.groom}
            </h2>

            <p>
              With love, today and always.
            </p>

            <div className="gold-line" />

            <span>
              {wedding.date} · Palermo, Italy
            </span>

          </footer>

        </div>

      )}

    </main>
  );
}

export default App;
