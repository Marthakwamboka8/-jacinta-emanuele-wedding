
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
  italianDate: "18 giugno 2027",
  time: "5:00 PM",
  italianTime: "17:00",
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
// LANGUAGE TRANSLATIONS
// ==========================================

const translations = {
  en: {
    language: "English",
    invited: "YOU ARE INVITED",
    envelopeCaption: "A SPECIAL INVITATION AWAITS YOU",
    openEnvelope: "Click the seal to open",
    ariaOpen: "Open wedding invitation",
    together: "TOGETHER WITH THEIR FAMILIES",
    invitation:
      "Joyfully invite you to celebrate their wedding.",
    reception: "Reception to follow",
    countdownEyebrow: "THE COUNTDOWN BEGINS",
    countdownTitle: "Until Forever",
    countdownDescription:
      "Every second brings us closer to forever.",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    storyEyebrow: "A NOTE FROM THE COUPLE",
    storyTitle: "Love, Laughter & Forever",
    story:
      "We are delighted to share this special milestone with the people who mean the most to us. Your presence will make our celebration even more meaningful, and we cannot wait to create beautiful memories together.",
    rsvpEyebrow: "KINDLY RESPOND",
    rsvpTitle: "Will You Join Us?",
    rsvpDescription:
      "Kindly let us know whether you will celebrate this special day with us.",
    thankYou: "Thank You!",
    success:
      "Your RSVP has been sent successfully. We look forward to celebrating with you.",
    fullName: "Full Name",
    namePlaceholder: "Enter your full name",
    email: "Email Address",
    emailPlaceholder: "Enter your email address",
    attendance: "Will You Attend?",
    selectResponse: "Select your response",
    accepts: "Joyfully accepts",
    declines: "Regretfully declines",
    sending: "Sending RSVP...",
    send: "Send RSVP",
    error:
      "Your RSVP could not be sent. Please check your connection and try again.",
    footer: "With love, today and always.",
  },

  it: {
    language: "Italiano",
    invited: "SIETE INVITATI",
    envelopeCaption: "UN INVITO SPECIALE VI ASPETTA",
    openEnvelope: "Cliccate sul sigillo per aprire",
    ariaOpen: "Apri l'invito di matrimonio",
    together: "INSIEME ALLE LORO FAMIGLIE",
    invitation:
      "Sono lieti di invitarvi a celebrare il loro matrimonio.",
    reception: "Il ricevimento seguirà la cerimonia",
    countdownEyebrow: "IL CONTO ALLA ROVESCIA INIZIA",
    countdownTitle: "Verso il per sempre",
    countdownDescription:
      "Ogni secondo ci avvicina a questo giorno speciale.",
    days: "Giorni",
    hours: "Ore",
    minutes: "Minuti",
    seconds: "Secondi",
    storyEyebrow: "UN MESSAGGIO DAGLI SPOSI",
    storyTitle: "Amore, Risate e Per Sempre",
    story:
      "Siamo felici di condividere questo momento speciale con le persone più importanti della nostra vita. La vostra presenza renderà la nostra festa ancora più significativa e non vediamo l'ora di creare insieme ricordi indimenticabili.",
    rsvpEyebrow: "CONFERMATE LA VOSTRA PRESENZA",
    rsvpTitle: "Sarete con Noi?",
    rsvpDescription:
      "Vi preghiamo di comunicarci se sarete presenti per festeggiare con noi questo giorno speciale.",
    thankYou: "Grazie!",
    success:
      "La vostra conferma è stata inviata con successo. Non vediamo l'ora di festeggiare insieme a voi.",
    fullName: "Nome e Cognome",
    namePlaceholder: "Inserite il vostro nome completo",
    email: "Indirizzo Email",
    emailPlaceholder: "Inserite il vostro indirizzo email",
    attendance: "Parteciperete?",
    selectResponse: "Selezionate la vostra risposta",
    accepts: "Con piacere, accetto",
    declines: "Mi dispiace, non potrò partecipare",
    sending: "Invio in corso...",
    send: "Invia la Conferma",
    error:
      "Non è stato possibile inviare la vostra risposta. Controllate la connessione e riprovate.",
    footer: "Con amore, oggi e per sempre.",
  },
};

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
// LANGUAGE SWITCHER
// ==========================================

function LanguageSwitcher({ language, setLanguage }) {
  return (
    <div
      className="language-switcher"
      aria-label="Choose language / Scegli la lingua"
    >
      <button
        type="button"
        className={`language-button ${language === "en" ? "active" : ""}`}
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
      >
        EN
      </button>

      <span className="language-divider">|</span>

      <button
        type="button"
        className={`language-button ${language === "it" ? "active" : ""}`}
        onClick={() => setLanguage("it")}
        aria-pressed={language === "it"}
      >
        IT
      </button>
    </div>
  );
}

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
  const [opened, setOpened] = useState(false);
  const [language, setLanguage] = useState("en");

  const [timeLeft, setTimeLeft] = useState(getCountdown);

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState("");

  const t = translations[language];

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

    // Keep the attendance value in English in
    // Jacinta's email, regardless of guest language.
    const attendanceValue = formData.get("attendance");

    const templateParams = {
      guestName: formData.get("guestName").trim(),
      guestEmail: formData.get("guestEmail").trim(),
      attendance: attendanceValue,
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

      setSubmitted(true);
      form.reset();

    } catch (error) {
      console.error("RSVP email error:", error);
      setEmailError(t.error);

    } finally {
      setSending(false);
    }
  };

  // ========================================
  // COUNTDOWN DISPLAY ITEMS
  // ========================================

  const countdownItems = [
    { label: t.days, value: timeLeft.days },
    { label: t.hours, value: timeLeft.hours },
    { label: t.minutes, value: timeLeft.minutes },
    { label: t.seconds, value: timeLeft.seconds },
  ];

  // ========================================
  // PAGE CONTENT
  // ========================================

  return (
    <main className="wedding-website">

      {!opened ? (

        // ====================================
        // OPENING BURGUNDY ENVELOPE
        // ====================================

        <section className="envelope-screen">

          <LanguageSwitcher
            language={language}
            setLanguage={setLanguage}
          />

          <div className="envelope-wrapper">

            <div className="envelope">

              <div className="envelope-back" />

              <div className="envelope-letter">

                <p>{t.invited}</p>

                <h2>
                  {wedding.bride} & {wedding.groom}
                </h2>

              </div>

              <div className="envelope-flap" />

              <div className="envelope-front" />

              <button
                className="wax-seal"
                onClick={() => setOpened(true)}
                aria-label={t.ariaOpen}
                type="button"
              >
                J <span>&</span> E
              </button>

            </div>

          </div>

          <p className="envelope-caption">
            {t.envelopeCaption}
          </p>

          <p className="envelope-instruction">
            {t.openEnvelope}
          </p>

        </section>

      ) : (

        // ====================================
        // MAIN WEDDING INVITATION
        // ====================================

        <div className="invitation-content">

          <LanguageSwitcher
            language={language}
            setLanguage={setLanguage}
          />

          {/* HERO / GLASS INVITATION */}

          <section className="glass-invitation">

            <div className="glass-card">

              <p className="eyebrow">
                {t.together}
              </p>

              <h1 className="couple-names">
                {wedding.bride}
                <span>&</span>
                {wedding.groom}
              </h1>

              <div className="gold-line" />

              <p className="invitation-text">
                {t.invitation}
              </p>

              <p className="wedding-date">
                {language === "it"
                  ? wedding.italianDate
                  : wedding.date}
              </p>

              <p className="wedding-time">
                {language === "it"
                  ? wedding.italianTime
                  : wedding.time}
              </p>

              <div className="venue">

                <strong>{wedding.venue}</strong>

                <p>{wedding.location}</p>

              </div>

              <p className="reception">
                {t.reception}
              </p>

            </div>

          </section>

          {/* COUNTDOWN */}

          <section className="countdown section">

            <p className="eyebrow">
              {t.countdownEyebrow}
            </p>

            <h2>{t.countdownTitle}</h2>

            <p className="section-description">
              {t.countdownDescription}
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

          {/* COUPLE'S STORY */}

          <section className="story section">

            <p className="eyebrow">
              {t.storyEyebrow}
            </p>

            <h2>{t.storyTitle}</h2>

            <div className="gold-line" />

            <p>{t.story}</p>

          </section>

          {/* RSVP SECTION */}

          <section className="rsvp section">

            <p className="eyebrow">
              {t.rsvpEyebrow}
            </p>

            <h2>{t.rsvpTitle}</h2>

            <p className="section-description">
              {t.rsvpDescription}
            </p>

            {submitted ? (

              <div
                className="success-message"
                role="status"
                aria-live="polite"
              >

                <h3>{t.thankYou}</h3>

                <p>{t.success}</p>

              </div>

            ) : (

              <form
                className="rsvp-form"
                onSubmit={handleRSVP}
              >

                {/* GUEST NAME */}

                <div className="form-group">

                  <label htmlFor="guestName">
                    {t.fullName}
                  </label>

                  <input
                    id="guestName"
                    type="text"
                    name="guestName"
                    placeholder={t.namePlaceholder}
                    autoComplete="name"
                    required
                  />

                </div>

                {/* GUEST EMAIL */}

                <div className="form-group">

                  <label htmlFor="guestEmail">
                    {t.email}
                  </label>

                  <input
                    id="guestEmail"
                    type="email"
                    name="guestEmail"
                    placeholder={t.emailPlaceholder}
                    autoComplete="email"
                    required
                  />

                </div>

                {/* ATTENDANCE */}

                <div className="form-group">

                  <label htmlFor="attendance">
                    {t.attendance}
                  </label>

                  <select
                    id="attendance"
                    name="attendance"
                    defaultValue=""
                    required
                  >

                    <option value="" disabled>
                      {t.selectResponse}
                    </option>

                    <option value="Joyfully accepts">
                      {t.accepts}
                    </option>

                    <option value="Regretfully declines">
                      {t.declines}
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

                  {sending ? t.sending : t.send}

                </button>

              </form>

            )}

          </section>

          {/* FOOTER */}

          <footer className="wedding-footer">

            <h2>
              {wedding.bride} & {wedding.groom}
            </h2>

            <p>{t.footer}</p>

            <div className="gold-line" />

            <span>
              {language === "it"
                ? wedding.italianDate
                : wedding.date} · Palermo, Italy
            </span>

          </footer>

        </div>

      )}

    </main>
  );
}

export default App;
