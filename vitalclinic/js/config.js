// ============================================================
//  VITALCLINIC — EDITABLE CLINIC CONFIGURATION
//  Edit this file to update clinic info across the whole site
// ============================================================

const CLINIC = {
  name:         "VitalClinic",
  tagline:      "Trusted Healthcare for Every Family",
  established:  "2010",

  // ── CONTACT  (REPLACE numbers/email below) ──────────────
  phone:        "+91 8667476313",           // <!-- REPLACE PHONE -->
  whatsapp:     "918667476313",             // <!-- REPLACE WHATSAPP --> (no + or spaces)
  email:        "info@vitalclinic.in",      // <!-- REPLACE EMAIL -->

  // ── ADDRESS ─────────────────────────────────────────────
  address:      "12, Anna Nagar Main Road,\nNear Government Hospital,\nChennai — 600 040",
  mapEmbed:     "",                         // <!-- PASTE GOOGLE MAPS EMBED URL HERE -->

  // ── TIMINGS ─────────────────────────────────────────────
  timings: [
    { day: "திங்கள் – சனி",  eng: "Mon – Sat",  time: "காலை 9:00 – மதியம் 1:00" },
    { day: "",               eng: "",            time: "மாலை 5:00 – இரவு 9:00"  },
    { day: "ஞாயிறு",         eng: "Sunday",      time: "Emergency only"          },
  ],

  // ── DOCTOR ──────────────────────────────────────────────
  doctor: {
    name:        "Dr. Kavitha Rajan",
    qual:        "MBBS, MD — General Physician",
    exp:         "12 Years of Experience",
    bio:         "Dr. Kavitha Rajan is a trusted family physician known for her patient-first approach, accurate diagnoses, and compassionate care. She speaks Tamil, English, and Hindi.",
    badge:       "MBBS · MD · General Medicine",
    photo:       "",  // <!-- REPLACE with image path e.g. images/doctor.jpg -->
  },

  // ── STATS ───────────────────────────────────────────────
  stats: [
    { num: "14+",  label: "Years of Care"   },
    { num: "10K+", label: "Happy Patients"  },
    { num: "4.9★", label: "Patient Rating"  },
  ],

  // ── WHATSAPP PRE-FILLED MESSAGE ─────────────────────────
  waMessage: "Hello VitalClinic, I would like to book an appointment.",
};
