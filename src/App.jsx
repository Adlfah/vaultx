import { useState, useEffect } from "react";
import {
  Shield,
  Lock,
  Plus,
  Trash2,
  Search,
  Copy,
  Sparkles,
  Trophy,
  Star,
  Menu,
  X,
} from "lucide-react";

import { motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";

/* ---------------- ENCRYPTION ---------------- */
import { encrypt, decrypt } from "./crypto";
/* ---------------- SOUND ---------------- */
const playSound = (type) => {
  const sounds = {
    click:
      "https://actions.google.com/sounds/v1/cartoon/pop.ogg",

    add:
      "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg",

    unlock:
      "https://actions.google.com/sounds/v1/alarms/beep_short.ogg",

    hover:
      "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg",
  };

  const audio = new Audio(sounds[type]);
  audio.volume = 0.25;
  audio.play();
};

/* ---------------- PASSWORD STRENGTH ---------------- */
const getStrength = (pass) => {
  if (!pass) return "None";

  let score = 0;

  if (pass.length >= 6) score++;
  if (pass.length >= 10) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;

  if (score <= 2) return "Weak";
  if (score <= 4) return "Medium";

  return "Ultra Secure";
};

const getGuardianMood = (password) => {
  const strength = getStrength(password);

  if (strength === "Weak") return "warning";
  if (strength === "Medium") return "neutral";

  return "strong";
};

const categories = [
  {
    id: "social",
    label: "Social 🌍",
  },
  {
    id: "banking",
    label: "Banking 🏦",
  },
  {
    id: "gaming",
    label: "Gaming 🎮",
  },
  {
    id: "work",
    label: "Work 💼",
  },
  {
    id: "crypto",
    label: "Crypto ₿",
  },
];

function App() {
  const [isLocked, setIsLocked] = useState(true);
  const [booting, setBooting] = useState(true);

  const [master, setMaster] = useState("");
  const [inputMaster, setInputMaster] = useState("");

  const [passwords, setPasswords] = useState([]);

  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [category, setCategory] = useState("social");

  const [search, setSearch] = useState("");

  const [theme, setTheme] = useState("guardian");
  const [guardian, setGuardian] = useState("blazzy");

  const [mood, setMood] = useState("idle");
  const [bootLines, setBootLines] = useState([]);
  const [unlocking, setUnlocking] = useState(false);

  const [achievements, setAchievements] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const strength = getStrength(password);

  const guardians = [
    { id: "blazzy", name: "Blazzy ⚡" },
    { id: "aegis", name: "Aegis 🛡️" },
    { id: "noir", name: "Noir 🕶️" },
    { id: "lyra", name: "Lyra 🔮" },
    { id: "frostbyte", name: "Frostbyte 🧊" },
    { id: "inferno", name: "Inferno 🔥" },
    { id: "eclipse", name: "Eclipse 🌙" },
    { id: "nexus", name: "Nexus 🧠" },
    { id: "sentinel", name: "Sentinel ⚔️" },
    { id: "oracle", name: "Oracle 👁️" },
  ];

  /* ---------------- BOOT ---------------- */
  useEffect(() => {
    const lines = [
      "Initializing VaultX...",
      "Loading Guardian Engine...",
      "Decrypting UI layers...",
      "Summoning protector entity...",
      "System ready.",
    ];

    let i = 0;

    const interval = setInterval(() => {
      setBootLines((prev) => [...prev, lines[i]]);
      i++;

      if (i === lines.length) {
        clearInterval(interval);

        setTimeout(() => {
          setBooting(false);
        }, 600);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- INIT ---------------- */
  useEffect(() => {
    const savedMaster = localStorage.getItem("vaultx-master");
    const savedData = localStorage.getItem("vaultx-data");

    if (savedMaster) setMaster(savedMaster);

    if (savedData) {
      setPasswords(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "vaultx-data",
      JSON.stringify(passwords)
    );
  }, [passwords]);

  /* ---------------- ACHIEVEMENTS ---------------- */
  useEffect(() => {
    let unlocked = [];

    if (passwords.length >= 1) {
      unlocked.push("🔥 First Secure Vault");
    }

    if (passwords.length >= 5) {
      unlocked.push("⚡ Vault Collector");
    }

    if (
      passwords.some(
        (p) =>
          getStrength(decode(p.password)) ===
          "Ultra Secure"
      )
    ) {
      unlocked.push("👁️ Oracle Approved");
    }

    setAchievements(unlocked);
  }, [passwords]);

  /* ---------------- MASTER ---------------- */
  const setInitialMaster = () => {
    if (!inputMaster) return;

    localStorage.setItem("vaultx-master", inputMaster);

    setMaster(inputMaster);

    setUnlocking(true);

    setTimeout(() => {
      setIsLocked(false);
      setUnlocking(false);
    }, 1000);
  };

  const unlockVault = () => {
    if (inputMaster === master) {
      playSound("unlock");

      setUnlocking(true);

      setTimeout(() => {
        setIsLocked(false);
        setUnlocking(false);
      }, 1000);
    } else {
      alert("Wrong master password");
    }
  };

  const lockVault = () => {
    setIsLocked(true);
    setInputMaster("");
  };

  /* ---------------- CRUD ---------------- */
  const addPassword = () => {
    if (!website || !username || !password) return;

    playSound("add");

    setPasswords([
      ...passwords,
      {
        id: Date.now(),
        website,
        username,
        category,
        password: encode(password),
      },
    ]);

    setWebsite("");
    setUsername("");
    setPassword("");

    setMood("strong");
  };

  const deletePassword = (id) => {
    setPasswords(passwords.filter((p) => p.id !== id));
  };

  const copyPassword = (text) => {
    navigator.clipboard.writeText(text);

    playSound("click");
  };

  const filtered = passwords.filter((p) =>
    p.website.toLowerCase().includes(search.toLowerCase())
  );

  const current = guardians.find(
    (g) => g.id === guardian
  );

  /* ---------------- BACKGROUND ---------------- */
  const renderBackground = () => {
    return (
      <>
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
            }}
            className={`absolute rounded-full ${
              theme === "guardian"
                ? "bg-cyan-400"
                : theme === "shadow"
                ? "bg-white/20"
                : "bg-pink-400"
            }`}
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:40px_40px]" />

        <motion.div
          animate={{
            y: ["-100%", "100%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-32"
        />

        {theme === "guardian" && (
          <>
            <motion.div
              animate={{
                x: [0, 40, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
              }}
              className="absolute w-96 h-96 bg-blue-500 blur-[140px] opacity-30 top-[-80px] left-[-80px]"
            />

            <motion.div
              animate={{
                x: [0, -40, 0],
                y: [0, 30, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
              }}
              className="absolute w-[500px] h-[500px] bg-cyan-400 blur-[180px] opacity-20 bottom-[-120px] right-[-120px]"
            />
          </>
        )}

        {theme === "shadow" && (
          <div className="absolute inset-0 bg-black/40" />
        )}

        {theme === "neon" && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute w-96 h-96 bg-purple-600 blur-[160px] opacity-30 top-[-80px] left-[-80px]"
            />

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute w-96 h-96 bg-pink-500 blur-[160px] opacity-20 bottom-[-80px] right-[-80px]"
            />
          </>
        )}
      </>
    );
  };

  /* ---------------- GUARDIAN VISUAL ---------------- */
  const renderGuardianAvatar = () => {
    return (
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [0, 3, -3, 0],
          scale:
            mood === "strong"
              ? [1, 1.12, 1]
              : [1, 1.03, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className={`w-28 h-28 rounded-full relative overflow-hidden ${
          guardian === "blazzy"
            ? "bg-gradient-to-br from-orange-400 via-red-500 to-pink-500"
            : guardian === "oracle"
            ? "bg-gradient-to-br from-purple-500 to-fuchsia-600"
            : guardian === "frostbyte"
            ? "bg-gradient-to-br from-cyan-300 to-blue-600"
            : "bg-gradient-to-br from-violet-500 to-pink-500"
        }`}
      >
        <motion.div
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="absolute inset-0 shadow-[0_0_80px_white]"
        />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute inset-5 rounded-full bg-white/20 blur-xl"
        />
      </motion.div>
    );
  };

  /* ---------------- BOOT SCREEN ---------------- */
  if (booting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden">

        <div className="absolute w-[500px] h-[500px] bg-violet-600 blur-[200px] opacity-20" />

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          className="text-center z-10"
        >
          <h1 className="text-6xl font-black tracking-[10px] mb-6">
            VAULTX
          </h1>

          <div className="text-sm text-slate-400 space-y-1">
            {bootLines.map((line, i) => (
              <motion.p
                key={i}
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
              >
                {line}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  /* ---------------- LOCK SCREEN ---------------- */
  if (isLocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative overflow-hidden">

        {unlocking && (
          <motion.div
            initial={{
              scale: 1,
              opacity: 1,
            }}
            animate={{
              scale: 25,
              opacity: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="fixed inset-0 bg-violet-500 z-50"
          />
        )}

        {renderBackground()}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="bg-white/5 p-6 sm:p-8 rounded-3xl w-full max-w-[420px] mx-4 text-center backdrop-blur-xl border border-white/10 z-10"
        >
          <Shield
            className="mx-auto mb-4 text-violet-400"
            size={42}
          />

          <h1 className="text-3xl font-bold mb-5">
            Vault Locked
          </h1>

          <input
            type="password"
            value={inputMaster}
            onChange={(e) => {
              setInputMaster(e.target.value);
              setMood(
                getGuardianMood(e.target.value)
              );
            }}
            className="w-full p-4 bg-black/30 rounded-2xl mb-5 outline-none border border-white/10"
            placeholder="Master Password"
          />

          <div className="mb-5">
            <div className="h-3 rounded-full bg-white/10 overflow-hidden">

              <motion.div
                className={
                  strength === "Weak"
                    ? "h-full bg-red-500"
                    : strength === "Medium"
                    ? "h-full bg-yellow-400"
                    : "h-full bg-green-500"
                }
                animate={{
                  width:
                    strength === "Weak"
                      ? "35%"
                      : strength === "Medium"
                      ? "70%"
                      : strength === "Ultra Secure"
                      ? "100%"
                      : "0%",
                }}
              />
            </div>

            <p className="text-sm text-slate-400 mt-2">
              Strength: {strength}
            </p>
          </div>

          <div className="flex justify-center mb-6">
            {renderGuardianAvatar()}
          </div>

          {!master ? (
            <button
              onClick={setInitialMaster}
              className="w-full bg-violet-600 py-4 rounded-2xl hover:bg-violet-500 transition"
            >
              Create Vault
            </button>
          ) : (
            <button
              onClick={unlockVault}
              className="w-full bg-violet-600 py-4 rounded-2xl hover:bg-violet-500 transition"
            >
              Unlock
            </button>
          )}
        </motion.div>
      </div>
    );
  }

  /* ---------------- MAIN ---------------- */
  return (
    <div
      className={`min-h-screen flex text-white relative overflow-x-hidden bg-gradient-to-br ${
        theme === "guardian"
          ? "from-blue-950 via-slate-950 to-black"
          : theme === "shadow"
          ? "from-black via-gray-950 to-black"
          : "from-purple-950 via-black to-indigo-950"
      }`}
    >
      {renderBackground()}

      {/* MOBILE HEADER BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 bg-black/60 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="bg-violet-600 p-1.5 rounded-xl">
            <Shield size={18} />
          </div>
          <span className="text-lg font-bold">VaultX</span>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* SIDEBAR OVERLAY (mobile) */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div className={`
        fixed md:static top-0 left-0 h-full md:h-auto z-50
        w-72 shrink-0 bg-black/80 md:bg-white/5 border-r border-white/10 backdrop-blur-xl p-6
        transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        overflow-y-auto
      `}>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600 p-2 rounded-2xl">
              <Shield />
            </div>
            <h1 className="text-2xl font-bold">VaultX</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <button
          onClick={() => { lockVault(); setSidebarOpen(false); }}
          className="text-slate-300 flex gap-2 mb-8 hover:text-white transition"
        >
          <Lock size={16} />
          Lock Vault
        </button>

        {/* THEMES */}
        <div className="space-y-3 text-sm mb-10">

          <p className="text-slate-400 uppercase tracking-wider">
            Themes
          </p>

          <button
            onMouseEnter={() => playSound("hover")}
            onClick={() => { setTheme("guardian"); setSidebarOpen(false); }}
            className="block hover:text-cyan-300 transition"
          >
            🛡️ Guardian
          </button>

          <button
            onMouseEnter={() => playSound("hover")}
            onClick={() => { setTheme("shadow"); setSidebarOpen(false); }}
            className="block hover:text-gray-300 transition"
          >
            ⚫ Shadow
          </button>

          <button
            onMouseEnter={() => playSound("hover")}
            onClick={() => { setTheme("neon"); setSidebarOpen(false); }}
            className="block hover:text-pink-300 transition"
          >
            🔮 Neon
          </button>

        </div>

        {/* GUARDIANS */}
        <div className="text-sm mb-10">

          <p className="text-slate-400 uppercase tracking-wider mb-3">
            Guardians
          </p>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">

            {guardians.map((g) => (
              <motion.button
                key={g.id}
                onClick={() => {
                  setGuardian(g.id);
                  setSidebarOpen(false);

                  if (g.id === "oracle") {
                    setMood("warning");
                  } else if (g.id === "blazzy") {
                    setMood("strong");
                  } else {
                    setMood("idle");
                  }
                }}
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className={`block w-full text-left px-4 py-3 rounded-2xl transition ${
                  guardian === g.id
                    ? "bg-white/10 border border-white/10"
                    : "hover:bg-white/5"
                }`}
              >
                {g.name}
              </motion.button>
            ))}

          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div>

          <p className="text-slate-400 uppercase tracking-wider mb-4">
            Achievements
          </p>

          <div className="space-y-3">

            {achievements.length === 0 && (
              <div className="text-sm text-slate-500">
                No achievements unlocked.
              </div>
            )}

            {achievements.map((a, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  x: -10,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                className="bg-white/5 border border-white/10 rounded-2xl p-3 text-sm flex items-center gap-2"
              >
                <Trophy size={16} />
                {a}
              </motion.div>
            ))}

          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-4 sm:p-6 md:p-10 z-10 pt-16 md:pt-10 min-w-0">

        {/* HEADER */}
        <div className="mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">

          {renderGuardianAvatar()}

          <div className="w-full">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-balance">
              VaultX 🔐
            </h2>

            <p className="text-slate-400 mt-2 text-base sm:text-lg">
              Active Guardian: {current?.name}
            </p>

            <div className="mt-3 flex items-center justify-center sm:justify-start gap-2 text-sm">

              <Sparkles size={16} />

              <p>
                {mood === "strong"
                  ? "Guardian energy stabilized."
                  : mood === "warning"
                  ? "Weak encryption detected."
                  : "System monitoring active."}
              </p>
            </div>

            <div className="mt-4 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-slate-300 backdrop-blur-xl text-left">

              {strength === "Weak" && (
                <p>
                  👁️ Oracle recommends:
                  Add symbols, numbers & uppercase letters.
                </p>
              )}

              {strength === "Medium" && (
                <p>
                  ⚡ Blazzy says:
                  Security improving... almost stabilized.
                </p>
              )}

              {strength === "Ultra Secure" && (
                <p>
                  🛡️ Aegis approved:
                  Maximum encryption integrity achieved.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <motion.div
          animate={{
            boxShadow:
              search.length > 0
                ? "0px 0px 25px rgba(168,85,247,0.3)"
                : "none",
          }}
          className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl mb-8 backdrop-blur-xl border border-white/10"
        >
          <Search />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none w-full"
            placeholder="Search passwords..."
          />
        </motion.div>

        {/* INPUTS */}
        <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-xl mb-10">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">

            <input
              value={website}
              onChange={(e) =>
                setWebsite(e.target.value)
              }
              className="p-3 bg-black/30 rounded-xl outline-none"
              placeholder="Website"
            />

            <input
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              className="p-3 bg-black/30 rounded-xl outline-none"
              placeholder="Username"
            />

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="p-3 bg-black/30 rounded-xl outline-none"
            >
              {categories.map((cat) => (
                <option
                  key={cat.id}
                  value={cat.id}
                  className="bg-black"
                >
                  {cat.label}
                </option>
              ))}
            </select>

            <div>
              <input
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);

                  setMood(
                    getGuardianMood(
                      e.target.value
                    )
                  );
                }}
                className="p-3 bg-black/30 rounded-xl outline-none w-full"
                placeholder="Password"
              />

              <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">

                <motion.div
                  className={
                    strength === "Weak"
                      ? "h-full bg-red-500"
                      : strength === "Medium"
                      ? "h-full bg-yellow-400"
                      : "h-full bg-green-500"
                  }
                  animate={{
                    width:
                      strength === "Weak"
                        ? "35%"
                        : strength === "Medium"
                        ? "70%"
                        : strength ===
                          "Ultra Secure"
                        ? "100%"
                        : "0%",
                  }}
                />
              </div>
            </div>

            <button
              onClick={addPassword}
              className="bg-violet-600 rounded-xl flex items-center justify-center gap-2 hover:bg-violet-500 transition p-3 sm:col-span-2 md:col-span-1"
            >
              <Plus size={18} />
              Add
            </button>

          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">

          {filtered.map((item) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              whileHover={{
                scale: 1.03,
                rotateX: 5,
                rotateY: -5,
              }}
              className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl relative overflow-hidden"
            >
              <motion.div
                animate={{
                  x: ["-120%", "120%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute top-0 left-0 w-1/2 h-full bg-white/10 blur-2xl rotate-12"
              />

              <div className="relative z-10 flex items-center justify-between mb-2">

                <h3 className="text-xl font-bold">
                  {item.website}
                </h3>

                <div className="text-xs bg-white/10 px-2 py-1 rounded-full">
                  {item.category}
                </div>
              </div>

              <p className="text-slate-400 mb-4 relative z-10">
                {item.username}
              </p>

              <div className="bg-black/30 p-3 rounded-xl flex items-center justify-between mb-4 relative z-10">
                <span>
                  {decode(item.password)}
                </span>

                <button
                  onClick={() =>
                    copyPassword(
                      decode(item.password)
                    )
                  }
                >
                  <Copy size={16} />
                </button>
              </div>

              <div className="flex items-center justify-between relative z-10">

                <div className="flex items-center gap-1 text-yellow-300 text-sm">
                  <Star size={14} />
                  {getStrength(
                    decode(item.password)
                  )}
                </div>

                <button
                  onClick={() =>
                    deletePassword(item.id)
                  }
                  className="text-red-400 flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
      <Analytics />
    </div>
  );
}

export default App;         
