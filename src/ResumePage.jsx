import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { playHover, playBack } from "./sound";

const VARIANTS = {
  magic: {
    tag: "MAGIC",
    items: [
      {
    items: {
        id: "i", badge: "I", title: "Thanatos", subtitle: "Repels most attacks, focuses on Dark skills", rank: 1,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Pisaca (Lvl15)", status: "Death" },
          { index: "02", title: "Pale Rider (Lvl 23)", status: "Death" },
          { index: "03", title: "Loa (Lvl 33)", status: "Death" },
          { index: "04", title: "Samael (Lvl 41)", status: "Death" },
          { index: "05", title: "Mot (Lvl 58)", status: "Death" },
          { index: "06", title: "Alice (Lvl 68)", status: "Death" },
        ],
        bullets: [
          "- Learns Dark Amp (Dark dmg dealt x1.5) at Lvl 79.",
          "- Learns Enduring Soul (Survive with 100% HP after a mortal blow once per battle) at Lvl 80.",
          "- Learns Brave Blade (Slash) at Lvl 82.",
          "- Learns Megidolaon (Almighty) at Lvl 84.",
          "- Possesses Maeigaon (Dark), Ghastly Fear (100% Instakill when inflicted with Fear) and Mamudoon (50% Instakill) upon Fusion.",
          "- Resists Fire, Ice, Electricity, and Wind",
          "- Repels Dark",
          "- Weak to Light",
          "- Unlocks when the Death Arcana is at Rank 10.",
        ],
      },
      {
        id: "ii", badge: "II", title: "Lucifer", subtitle: "Has zero weaknesses, single-target magic skills", rank: 2,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Samael (Lvl 41)", status: "Death" },
          { index: "02", title: "Abaddon (Lvl 76)", status: "Devil" },
          { index: "03", title: "Beelzebub (Lvl 81)", status: "Devil" },
          { index: "04", title: "Satan (Lvl 82)", status: "Judgement" },
          { index: "05", title: "Helel (Lvl 88)", status: "Star"},
        ],
        bullets: [
          "- Learns Inferno (Fire) at Lvl 90.",
          "- Learns Panta Rhei (Wind) at Lvl 92.",
          "- Learns Diamond Dust (Ice) at Lvl 94.",
          "- Learns Resist Phys (Slash, Strike, Pierce dmg taken x0.5) at Lvl 96.",
          "- Possesses Megidolaon (Almighty), Debilitate (Lowers enemy attack, defense, and evasion/hit chance), and Brave Blade upon Fusion.",
          "- Absorbs Fire and Electricity",
          "- Repels Dark",
          "- Unlocks upon completing Elizabeth request #81.",
        ],
      },
      {
        id: "iii", badge: "III", title: "Alice", subtitle: "Shadow clearing, multi-target magic skills", rank: 3,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Pixie (Lvl 2)", status: "Lovers" },
          { index: "02", title: "Lilim (Lvl 8)", status: "Devil" },
          { index: "03", title: "Narcissus (Lvl 23)", status: "Lovers" },
          { index: "04", title: "Titania (Lvl 49)", status: "Lovers" },
        ],
        bullets: [
          "- Learns Die For Me! (70% Instakill) at Lvl 69.",
          "- Learns Mudo Boost (Dark instakill affliction rate x1.5) at Lvl 70.",
          "- Learns Endure Light (100% chance to endure Light instakill) at Lvl 72.",
          "- Learns Megidolaon (Almighty) at Lvl 74.",
          "- Possesses Mudoon (50% Instakill), Maeigaon (Dark), and Spirit Drain (20 dmg dealt, restores SP) upon Fusion.",
          "- Repels Dark",
          "- Weak to Light",
        ],
      },
      {
        id: "iv", badge: "IV", title: "Loki", subtitle: "Learns multi-target magic skills", rank: 4,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Seth + Succubus", status: "Dyad" },
          { index: "02", title: "White Rider + Gabriel", status: "Dyad" },
          { index: "03", title: "P3R Fusion Calc", status: "Others" },
        ],
        bullets: [
          "- Learns Megidola (Almighty) at Lvl 72.",
          "- Learns Single-Target Boost (Single-target skill dmg dealt x1.5) at Lvl 73.",
          "- Learns Soul Shift (5 SP restore to ally when shifting to them) at Lvl 74.",
          "- Learns Spell Master (SP costs x0.5) at Lvl 76.",
          "- Learns Trickster (Almighty) at T1. (Theurgy)",
          "- Possesses Agidyne (Fire), Bufudyne (Ice), Ziodyne (Elec), and Garudyne (Wind) upon Fusion.",
          "- Nulls Ice",
          "- Absorbs Wind",
          "- Resists Dark",
          "- Weak to Fire",
        ],
      },
       {
        id: "v", badge: "V", title: "Norn", subtitle: "Focuses on Wind attacks & full-party healing", rank: 5,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Clotho (Lvl 37)", status: "Fortune" },
          { index: "02", title: "Lachesis (Lvl 44)", status: "Fortune" },
          { index: "03", title: "Atropos (Lvl 56)", status: "Fortune" },
        ],
        bullets: [
          "- Learns Invigorate 3 (7 SP restore each turn) at Lvl 66.",
          "- Learns Mediarahan (100% HP restore) at Lvl 68.",
          "- Learns Soul Link (8 SP restore when receiving Shift) at Lvl 70.",
          "- Learns Salvation (100% HP restore to party + cures non-special ailments) at Lvl 72.",
          "- Possesses Magarudyne (Wind), Panta Rhei (Wind), and Wind Amp (Wind dmg dealt x1.5) upon Fusion.",
          "- Nulls Fire",
          "- Repels Ice",
          "- Absorbs Wind",
          "- Weak to Elec",
        ],
      },
    ],
  },
      {
        id: "ii", badge: "II", title: "SKILLS", subtitle: "Frontend / Design / UI", rank: 4,
        panelTitle: "SKILLS LOG",
        rows: [
          { index: "01", title: "Samael (Lvl 41)", status: "Death" },
          { index: "02", title: "Abaddon (Lvl 76)", status: "Devil" },
          { index: "03", title: "Beelzebub (Lvl 81)", status: "Devil" },
          { index: "04", title: "Satan (Lvl 82)", status: "Judgement" },
          { index: "05", title: "Helel (Lvl 88)", status: "Star"},
        ],
        bullets: [
          "- Learns Inferno (Fire) at Lvl 90.",
          "- Learns Panta Rhei (Wind) at Lvl 92.",
          "- Learns Diamond Dust (Ice) at Lvl 94.",
          "- Learns Resist Phys (Slash, Strike, Pierce dmg taken x0.5) at Lvl 96.",
          "- Possesses Megidolaon (Almighty), Debilitate (Lowers enemy attack, defense, and evasion/hit chance), and Brave Blade upon Fusion.",
          "- Absorbs Fire and Electricity",
          "- Repels Dark",
          "- Unlocks upon completing Elizabeth request #81.",
        ],
      },
      {
        id: "iii", badge: "III", title: "Alice", subtitle: "Shadow clearing, multi-target magic skills", rank: 3,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Pixie (Lvl 2)", status: "Lovers" },
          { index: "02", title: "Lilim (Lvl 8)", status: "Devil" },
          { index: "03", title: "Narcissus (Lvl 23)", status: "Lovers" },
          { index: "04", title: "Titania (Lvl 49)", status: "Lovers" },
        ],
        bullets: [
          "- Learns Die For Me! (70% Instakill) at Lvl 69.",
          "- Learns Mudo Boost (Dark instakill affliction rate x1.5) at Lvl 70.",
          "- Learns Endure Light (100% chance to endure Light instakill) at Lvl 72.",
          "- Learns Megidolaon (Almighty) at Lvl 74.",
          "- Possesses Mudoon (50% Instakill), Maeigaon (Dark), and Spirit Drain (20 dmg dealt, restores SP) upon Fusion.",
          "- Repels Dark",
          "- Weak to Light",
        ],
      },
      {
        id: "iv", badge: "IV", title: "Loki", subtitle: "Learns multi-target magic skills", rank: 4,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Seth + Succubus", status: "Dyad" },
          { index: "02", title: "White Rider + Gabriel", status: "Dyad" },
          { index: "03", title: "P3R Fusion Calc", status: "Others" },
        ],
        bullets: [
          "- Learns Megidola (Almighty) at Lvl 72.",
          "- Learns Single-Target Boost (Single-target skill dmg dealt x1.5) at Lvl 73.",
          "- Learns Soul Shift (5 SP restore to ally when shifting to them) at Lvl 74.",
          "- Learns Spell Master (SP costs x0.5) at Lvl 76.",
          "- Learns Trickster (Almighty) at T1. (Theurgy)",
          "- Possesses Agidyne (Fire), Bufudyne (Ice), Ziodyne (Elec), and Garudyne (Wind) upon Fusion.",
          "- Nulls Ice",
          "- Absorbs Wind",
          "- Resists Dark",
          "- Weak to Fire",
        ],
      },
       {
        id: "v", badge: "V", title: "Norn", subtitle: "Focuses on Wind attacks & full-party healing", rank: 5,
        panelTitle: "How to Fuse?",
        rows: [
          { index: "01", title: "Clotho (Lvl 37)", status: "Fortune" },
          { index: "02", title: "Lachesis (Lvl 44)", status: "Fortune" },
          { index: "03", title: "Atropos (Lvl 56)", status: "Fortune" },
        ],
        bullets: [
          "- Learns Invigorate 3 (7 SP restore each turn) at Lvl 66.",
          "- Learns Mediarahan (100% HP restore) at Lvl 68.",
          "- Learns Soul Link (8 SP restore when receiving Shift) at Lvl 70.",
          "- Learns Salvation (100% HP restore to party + cures non-special ailments) at Lvl 72.",
          "- Possesses Magarudyne (Wind), Panta Rhei (Wind), and Wind Amp (Wind dmg dealt x1.5) upon Fusion.",
          "- Nulls Fire",
          "- Repels Ice",
          "- Absorbs Wind",
          "- Weak to Elec",
        ],
      },
    ],
  },
  physical: {
    tag: "PHYSICAL",
    items: [
      {
        id: "i", badge: "I", title: "EDUCATION", subtitle: "University / Coursework", rank: 3,
        panelTitle: "EDUCATION LOG",
        rows: [
          { index: "01", title: "General Education", status: "Complete" },
          { index: "02", title: "Computer Science Core", status: "In Progress" },
          { index: "03", title: "Elective Track", status: "Queued" },
          { index: "04", title: "Capstone Prep", status: "Pending" },
        ],
        bullets: [
          "- Maintain progress across required classes and supporting work.",
          "- Track portfolio-ready projects tied to coursework and labs.",
          "- Keep materials prepared for internships, research, and review.",
        ],
      },
      {
        id: "ii", badge: "II", title: "SKILLS", subtitle: "Frontend / Design / UI", rank: 4,
        panelTitle: "SKILLS LOG",
        rows: [
          { index: "01", title: "JavaScript", status: "Advanced" },
          { index: "02", title: "React", status: "Intermediate" },
          { index: "03", title: "UI Design", status: "Intermediate" },
          { index: "04", title: "Git / GitHub", status: "Beginner" },
        ],
        bullets: [
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
        ],
      },
      {
        id: "iii", badge: "III", title: "PROJECTS", subtitle: "Featured Work", rank: 5,
        panelTitle: "PROJECTS LOG",
        rows: [
          { index: "01", title: "Project One", status: "Complete" },
          { index: "02", title: "Project Two", status: "In Progress" },
          { index: "03", title: "Project Three", status: "Queued" },
          { index: "04", title: "Project Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
        ],
      },
      {
        id: "iv", badge: "IV", title: "EXPERIENCE", subtitle: "Internships / Roles", rank: 2,
        panelTitle: "EXPERIENCE LOG",
        rows: [
          { index: "01", title: "Role One", status: "Complete" },
          { index: "02", title: "Role Two", status: "In Progress" },
          { index: "03", title: "Role Three", status: "Queued" },
          { index: "04", title: "Role Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
        ],
      },
    ],
  },
  support: {
    tag: "SUPPORT",
    items: [
      {
        id: "i", badge: "I", title: "EDUCATION", subtitle: "University / Coursework", rank: 3,
        panelTitle: "EDUCATION LOG",
        rows: [
          { index: "01", title: "General Education", status: "Complete" },
          { index: "02", title: "Computer Science Core", status: "In Progress" },
          { index: "03", title: "Elective Track", status: "Queued" },
          { index: "04", title: "Capstone Prep", status: "Pending" },
        ],
        bullets: [
          "- Maintain progress across required classes and supporting work.",
          "- Track portfolio-ready projects tied to coursework and labs.",
          "- Keep materials prepared for internships, research, and review.",
        ],
      },
      {
        id: "ii", badge: "II", title: "SKILLS", subtitle: "Frontend / Design / UI", rank: 4,
        panelTitle: "SKILLS LOG",
        rows: [
          { index: "01", title: "JavaScript", status: "Advanced" },
          { index: "02", title: "React", status: "Intermediate" },
          { index: "03", title: "UI Design", status: "Intermediate" },
          { index: "04", title: "Git / GitHub", status: "Beginner" },
        ],
        bullets: [
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
        ],
      },
      {
        id: "iii", badge: "III", title: "PROJECTS", subtitle: "Featured Work", rank: 5,
        panelTitle: "PROJECTS LOG",
        rows: [
          { index: "01", title: "Project One", status: "Complete" },
          { index: "02", title: "Project Two", status: "In Progress" },
          { index: "03", title: "Project Three", status: "Queued" },
          { index: "04", title: "Project Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
        ],
      },
      {
        id: "iv", badge: "IV", title: "EXPERIENCE", subtitle: "Internships / Roles", rank: 2,
        panelTitle: "EXPERIENCE LOG",
        rows: [
          { index: "01", title: "Role One", status: "Complete" },
          { index: "02", title: "Role Two", status: "In Progress" },
          { index: "03", title: "Role Three", status: "Queued" },
          { index: "04", title: "Role Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
        ],
      },
    ],
  },
  overall: {
    tag: "OVERALL",
    items: [
      {
        id: "i", badge: "I", title: "EDUCATION", subtitle: "University / Coursework", rank: 3,
        panelTitle: "EDUCATION LOG",
        rows: [
          { index: "01", title: "General Education", status: "Complete" },
          { index: "02", title: "Computer Science Core", status: "In Progress" },
          { index: "03", title: "Elective Track", status: "Queued" },
          { index: "04", title: "Capstone Prep", status: "Pending" },
        ],
        bullets: [
          "- Maintain progress across required classes and supporting work.",
          "- Track portfolio-ready projects tied to coursework and labs.",
          "- Keep materials prepared for internships, research, and review.",
        ],
      },
      {
        id: "ii", badge: "II", title: "SKILLS", subtitle: "Frontend / Design / UI", rank: 4,
        panelTitle: "SKILLS LOG",
        rows: [
          { index: "01", title: "JavaScript", status: "Advanced" },
          { index: "02", title: "React", status: "Intermediate" },
          { index: "03", title: "UI Design", status: "Intermediate" },
          { index: "04", title: "Git / GitHub", status: "Beginner" },
        ],
        bullets: [
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
        ],
      },
      {
        id: "iii", badge: "III", title: "PROJECTS", subtitle: "Featured Work", rank: 5,
        panelTitle: "PROJECTS LOG",
        rows: [
          { index: "01", title: "Project One", status: "Complete" },
          { index: "02", title: "Project Two", status: "In Progress" },
          { index: "03", title: "Project Three", status: "Queued" },
          { index: "04", title: "Project Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
        ],
      },
      {
        id: "iv", badge: "IV", title: "EXPERIENCE", subtitle: "Internships / Roles", rank: 2,
        panelTitle: "EXPERIENCE LOG",
        rows: [
          { index: "01", title: "Role One", status: "Complete" },
          { index: "02", title: "Role Two", status: "In Progress" },
          { index: "03", title: "Role Three", status: "Queued" },
          { index: "04", title: "Role Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
        ],
      },
    ],
  },
  info: {
    tag: "INFO",
    items: [
      {
        id: "i", badge: "I", title: "EDUCATION", subtitle: "University / Coursework", rank: 3,
        panelTitle: "EDUCATION LOG",
        rows: [
          { index: "01", title: "General Education", status: "Complete" },
          { index: "02", title: "Computer Science Core", status: "In Progress" },
          { index: "03", title: "Elective Track", status: "Queued" },
          { index: "04", title: "Capstone Prep", status: "Pending" },
        ],
        bullets: [
          "- Maintain progress across required classes and supporting work.",
          "- Track portfolio-ready projects tied to coursework and labs.",
          "- Keep materials prepared for internships, research, and review.",
        ],
      },
      {
        id: "ii", badge: "II", title: "SKILLS", subtitle: "Frontend / Design / UI", rank: 4,
        panelTitle: "SKILLS LOG",
        rows: [
          { index: "01", title: "JavaScript", status: "Advanced" },
          { index: "02", title: "React", status: "Intermediate" },
          { index: "03", title: "UI Design", status: "Intermediate" },
          { index: "04", title: "Git / GitHub", status: "Beginner" },
        ],
        bullets: [
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
          "- Replace this text with your own skills details.",
        ],
      },
      {
        id: "iii", badge: "III", title: "PROJECTS", subtitle: "Featured Work", rank: 5,
        panelTitle: "PROJECTS LOG",
        rows: [
          { index: "01", title: "Project One", status: "Complete" },
          { index: "02", title: "Project Two", status: "In Progress" },
          { index: "03", title: "Project Three", status: "Queued" },
          { index: "04", title: "Project Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
          "- Replace this text with your own project details.",
        ],
      },
      {
        id: "iv", badge: "IV", title: "EXPERIENCE", subtitle: "Internships / Roles", rank: 2,
        panelTitle: "EXPERIENCE LOG",
        rows: [
          { index: "01", title: "Role One", status: "Complete" },
          { index: "02", title: "Role Two", status: "In Progress" },
          { index: "03", title: "Role Three", status: "Queued" },
          { index: "04", title: "Role Four", status: "Pending" },
        ],
        bullets: [
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
          "- Replace this text with your own experience details.",
        ],
      },
    ],
  },
};

export default function ResumePage({ src, variant = "magic" }) {
  const cfg = VARIANTS[variant] ?? VARIANTS.magic;
  const ITEMS = cfg.items;
  const navigate = useNavigate();
  const [active, setActive] = useState(1);
  const [mounted, setMounted] = useState(false);

  const goBack = () => {
    playBack();
    navigate(-1);
  };

  const prevActive = useRef(active);
  useEffect(() => {
    if (prevActive.current !== active) {
      prevActive.current = active;
      playHover();
    }
  }, [active]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive((i) => Math.min(ITEMS.length - 1, i + 1));
      if (e.key === "ArrowLeft") goBack();
      if (e.key === "Escape" || e.key === "Backspace") goBack();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, ITEMS.length]);

  return (
    <div id="menu-screen">
      <video src={src} autoPlay loop muted playsInline />
      <div className="resume-entry-mask" aria-hidden="true">
        <video className="resume-entry-video" src={src} autoPlay loop muted playsInline />
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&display=swap');

        .resume-entry-mask {
          position: absolute;
          inset: 0;
          z-index: 9;
          overflow: hidden;
          background: #0047FF;
          clip-path: circle(0 at 50% 50%);
          animation: resume-entry-reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          pointer-events: none;
        }

        .resume-entry-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @keyframes resume-entry-reveal {
          from { clip-path: circle(0 at 50% 50%); }
          to { clip-path: circle(150vmax at 50% 50%); }
        }

        .resume-overlay {
          position: absolute;
          inset: 0;
          z-index: 10;
          pointer-events: none;
        }

        .resume-stack {
          position: absolute;
          top: 9vh;
          left: 2.8vw;
          width: min(47vw, 720px);
          display: flex;
          flex-direction: column;
          gap: 10px;
          pointer-events: none;
          transform: scale(0.9);
          transform-origin: top left;
        }

        .resume-list-tag {
          font-family: 'Anton', sans-serif;
          font-size: 92px;
          line-height: 0.9;
          color: #f6fbff;
          letter-spacing: 2px;
          margin: 0 0 6px 12px;
          text-shadow: 0 2px 0 rgba(0,0,0,0.18);
          opacity: 0;
          transform: translateX(-24px);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .resume-list-tag.mounted {
          opacity: 1;
          transform: translateX(0);
        }

        .resume-card-wrap {
          position: relative;
          opacity: 0;
          transform: translateX(-48px);
          transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: all;
          cursor: pointer;
        }
        .resume-card-wrap.mounted {
          opacity: 1;
          transform: translateX(0);
        }

        .resume-card {
          position: relative;
          height: 112px;
          background: #10185f;
          clip-path: polygon(0 0, 97% 0, 100% 100%, 3% 100%);
          box-shadow: 0 8px 0 rgba(5, 13, 59, 0.85);
          transition: transform 0.22s ease, background 0.22s ease, box-shadow 0.22s ease;
          overflow: visible;
        }
        .resume-card-wrap.active .resume-card {
          background: #ffffff;
          box-shadow: 10px 8px 0 #d63232;
          transform: translateX(6px);
        }

        .resume-card-inner {
          position: absolute;
          inset: 0;
          padding: 14px 22px 14px 62px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .resume-badge {
          position: absolute;
          top: 10px;
          left: -10px;
          width: 56px;
          height: 70px;
          background: #0b113d;
          border: 3px solid #9cf7ff;
          clip-path: polygon(14% 0, 100% 0, 84% 100%, 0 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          transform: rotate(-8deg);
          box-shadow: 0 4px 0 rgba(0,0,0,0.28);
          transition: background 0.22s ease, border-color 0.22s ease;
        }
        .resume-badge-text {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 36px;
          color: #d2fdff;
          letter-spacing: 1px;
          transform: rotate(8deg);
        }
        .resume-card-wrap.active .resume-badge {
          background: #000;
          border-color: #000;
        }
        .resume-card-wrap.active .resume-badge-text {
          color: #fff;
        }

        .resume-title {
          font-family: 'Anton', sans-serif;
          font-size: 56px;
          line-height: 0.9;
          letter-spacing: 1px;
          color: #a5f6ff;
          transition: color 0.22s ease;
        }
        .resume-card-wrap.active .resume-title {
          color: #000;
        }

        .resume-rank {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 2px;
          flex-shrink: 0;
        }
        .resume-rank-label {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          letter-spacing: 2px;
          color: #9ffbff;
          transition: color 0.22s ease;
        }
        .resume-rank-number {
          font-family: 'Anton', sans-serif;
          font-size: 70px;
          line-height: 0.82;
          color: #9ffbff;
          transition: color 0.22s ease;
        }
        .resume-card-wrap.active .resume-rank-label,
        .resume-card-wrap.active .resume-rank-number {
          color: #000;
        }

        .resume-subtitle-bar {
          position: absolute;
          left: 64px;
          right: 14px;
          bottom: 12px;
          height: 34px;
          background: #85f4ff;
          clip-path: polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
          display: flex;
          align-items: center;
          padding: 0 18px;
          transition: background 0.22s ease;
        }
        .resume-card-wrap.active .resume-subtitle-bar {
          background: #000;
        }

        .resume-subtitle {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          line-height: 1;
          letter-spacing: 1px;
          color: #041238;
          transition: color 0.22s ease;
        }
        .resume-card-wrap.active .resume-subtitle {
          color: #fff;
        }

        .resume-detail-panel {
          position: absolute;
          top: 9.5vh;
          right: 4.5vw;
          width: min(39vw, 620px);
          min-height: 74vh;
          z-index: 12;
          padding: 22px 24px 24px 24px;
          background: linear-gradient(180deg, rgba(15, 28, 105, 0.96) 0%, rgba(8, 16, 68, 0.97) 100%);
          clip-path: polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
          box-shadow:
            inset 0 0 0 1px rgba(133, 244, 255, 0.16),
            16px 16px 0 rgba(0, 6, 30, 0.55);
          overflow: hidden;
        }
        .resume-detail-panel::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(135deg, rgba(133, 244, 255, 0.08) 0 15%, transparent 15% 100%),
            linear-gradient(180deg, rgba(255,255,255,0.05), transparent 24%);
          pointer-events: none;
        }
        .resume-detail-top {
          position: relative;
          display: grid;
          grid-template-columns: 70px 1fr auto;
          align-items: center;
          gap: 14px;
          min-height: 92px;
          padding: 0 18px;
          background: linear-gradient(90deg, #8ef5ff 0%, #d3fdff 100%);
          clip-path: polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%);
          color: #08153f;
          box-shadow: 10px 0 0 rgba(255, 94, 136, 0.88);
        }
        .resume-detail-top-index {
          font-family: 'Anton', sans-serif;
          font-size: 46px;
          line-height: 1;
        }
        .resume-detail-top-title {
          font-family: 'Anton', sans-serif;
          font-size: 42px;
          line-height: 0.92;
          letter-spacing: 1px;
        }
        .resume-detail-top-progress {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 42px;
          letter-spacing: 2px;
          line-height: 1;
        }
        .resume-detail-list {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 18px;
        }
        .resume-detail-row {
          display: grid;
          grid-template-columns: 50px 1fr auto;
          align-items: center;
          gap: 14px;
          min-height: 56px;
          padding: 0 14px;
          background: rgba(8, 18, 72, 0.96);
          clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          box-shadow: inset 0 0 0 1px rgba(140, 239, 255, 0.12);
          transition: transform 0.16s ease, background 0.16s ease;
        }
        .resume-detail-row:hover {
          transform: translateX(4px);
          background: rgba(12, 26, 94, 1);
        }
        .resume-detail-row-index {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 26px;
          letter-spacing: 1px;
          color: #94f4ff;
        }
        .resume-detail-row-title {
          font-family: 'Anton', sans-serif;
          font-size: 28px;
          line-height: 1;
          color: #f2fcff;
        }
        .resume-detail-status {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          line-height: 1;
          letter-spacing: 1.1px;
          color: #06133b;
          background: #8df6ff;
          padding: 7px 12px;
          clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
        }
        .resume-detail-bottom {
          position: relative;
          margin-top: 22px;
          padding: 18px;
          background: rgba(5, 13, 57, 0.97);
          clip-path: polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%);
          box-shadow: inset 0 0 0 1px rgba(145, 239, 255, 0.12);
        }
        .resume-detail-bottom-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 30px;
          letter-spacing: 2px;
          color: #91f5ff;
          margin-bottom: 14px;
        }
        .resume-detail-bullets {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .resume-detail-bullet {
          font-family: 'Anton', sans-serif;
          font-size: 21px;
          line-height: 1.15;
          color: #edfaff;
        }

        .resume-mobile-controls {
          display: none;
        }

        .resume-mobile-btn {
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(6, 13, 55, 0.8);
          color: #fff;
          font-family: 'Bebas Neue', sans-serif;
          letter-spacing: 1.2px;
          font-size: 13px;
          padding: 7px 12px;
          border-radius: 8px;
          min-width: 84px;
        }

        @media (max-width: 768px) {
          .resume-mobile-controls {
            position: fixed;
            left: 8px;
            right: 8px;
            bottom: max(8px, env(safe-area-inset-bottom));
            z-index: 20;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            gap: 8px;
            pointer-events: all;
          }
        }

      `}</style>

      <div className="resume-overlay">
        <div className="resume-stack">
          <div className={`resume-list-tag${mounted ? " mounted" : ""}`}>{cfg.tag}</div>
          {ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`resume-card-wrap${active === index ? " active" : ""}${mounted ? " mounted" : ""}`}
              style={{ transitionDelay: `${index * 55}ms` }}
              onMouseEnter={() => {
                setActive(index);
              }}
              onClick={() => {
                setActive(index);
              }}
            >
              <div className="resume-card">
                <div className="resume-badge">
                  <div className="resume-badge-text">{item.badge}</div>
                </div>
                <div className="resume-card-inner">
                  <div className="resume-title">{item.title}</div>
                  <div className="resume-rank">
                    <div className="resume-rank-label">RANK</div>
                    <div className="resume-rank-number">{item.rank}</div>
                  </div>
                </div>
                <div className="resume-subtitle-bar">
                  <div className="resume-subtitle">{item.subtitle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {ITEMS[active] && (
          <div className="resume-detail-panel" key={ITEMS[active].id}>
            <div className="resume-detail-top">
              <div className="resume-detail-top-index">{String(active + 1).padStart(2, "0")}</div>
              <div className="resume-detail-top-title">{ITEMS[active].panelTitle}</div>
              <div className="resume-detail-top-progress">7/5</div>
            </div>

            <div className="resume-detail-list">
              {ITEMS[active].rows.map((row) => (
                <div className="resume-detail-row" key={row.index}>
                  <div className="resume-detail-row-index">{row.index}</div>
                  <div className="resume-detail-row-title">{row.title}</div>
                  <div className="resume-detail-status">{row.status}</div>
                </div>
              ))}
            </div>

            <div className="resume-detail-bottom">
              <div className="resume-detail-bottom-title">DETAILS</div>
              <div className="resume-detail-bullets">
                {ITEMS[active].bullets.map((b, i) => (
                  <div className="resume-detail-bullet" key={i}>{b}</div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      <div className="resume-mobile-controls" aria-label="Resume mobile controls">
        <button className="resume-mobile-btn" type="button" onClick={goBack}>
          BACK
        </button>
      </div>
    </div>
  );
}
