import { useState, useEffect } from "react"; 
import {Shield,Lock,Plus,Trash2,Search,Copy,Sparkles,Trophy,Star,} from "lucide-react";
import { motion } from "framer-motion";

/* ---------------- ENCRYPTION ---------------- */
import { encrypt, decrypt } from "./utils/crypto";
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

        requestAnimationFrame(() => {
          setBooting(false);
        });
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
      try {
        setPasswords(JSON.parse(savedData));
      } catch (e) {
        setPasswords([]);
      }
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
          getStrength(decrypt(p.password)) ===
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
        password: encrypt(password),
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
  
  const current = guardians.find((g) => g.id === guardian);

  /* ---------------- BACKGROUND ---------------- */
  /* ---------------- BACKGROUND (FIXED + MOBILE OPTIMIZED) ---------------- */
const renderBackground = () => {
  // stable particles (no random on every render)
  const particles = Array.from({ length: 18 });

  return (
    <>
      {/* PARTICLES (lightweight + stable) */}
      {particles.map((_, i) => {
        const size = 2 + (i % 2);
        const posX = (i * 7) % 100;
        const posY = (i * 11) % 100;

        return (
          <motion.div
            key={i}
            animate={{
              y: [0, -25, 0],
              opacity: [0.15, 0.6, 0.15],
            }}
            transition={{
              duration: 6 + (i % 3),
              repeat: Infinity,
            }}
            className={`absolute rounded-full pointer-events-none ${
              theme === "guardian"
                ? "bg-cyan-400"
                : theme === "shadow"
                ? "bg-white/10"
                : "bg-pink-400"
            }`}
            style={{
              width: size,
              height: size,
              left: `${posX}%`,
              top: `${posY}%`,
            }}
          />
        );
      })}

      {/* GRID (lighter opacity for mobile) */}
      <div className="absolute inset-0 opacity-[0.03] md:opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:30px_30px]" />

      {/* SCANNER (reduced intensity on mobile) */}
      <motion.div
        animate={{
          y: ["-100%", "100%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-24 opacity-40 md:opacity-100"
      />

      {/* THEMES */}
      {theme === "guardian" && (
        <>
          {/* top glow */}
          <div className="absolute w-40 md:w-96 h-40 md:h-96 bg-blue-500 blur-[80px] md:blur-[140px] opacity-20 md:opacity-30 top-[-40px] left-[-40px]" />

          {/* bottom glow */}
          <div className="absolute w-52 md:w-[500px] h-52 md:h-[500px] bg-cyan-400 blur-[100px] md:blur-[180px] opacity-10 md:opacity-20 bottom-[-60px] right-[-60px]" />
        </>
      )}

      {theme === "shadow" && (
        <div className="absolute inset-0 bg-black/40" />
      )}

      {theme === "neon" && (
        <>
          <div className="absolute w-40 md:w-96 h-40 md:h-96 bg-purple-600 blur-[80px] md:blur-[160px] opacity-20 top-[-40px] left-[-40px]" />

          <div className="absolute w-40 md:w-96 h-40 md:h-96 bg-pink-500 blur-[80px] md:blur-[160px] opacity-15 bottom-[-40px] right-[-40px]" />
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
          y: [0, -10, 0],
          rotate: [0, 3, -3, 0],
          scale: mood === "strong" ? [1, 1.1, 1] : [1, 1.02, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className={`w-20 h-20 md:w-28 md:h-28 rounded-full relative overflow-hidden ${
          guardian === "blazzy"
            ? "bg-gradient-to-br from-orange-400 via-red-500 to-pink-500"
            : guardian === "oracle"
            ? "bg-gradient-to-br from-purple-500 to-fuchsia-600"
            : guardian === "frostbyte"
            ? "bg-gradient-to-br from-cyan-300 to-blue-600"
            : "bg-gradient-to-br from-violet-500 to-pink-500"
        }`}
      >
        {/* glow */}
        <motion.div
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="absolute inset-0 shadow-[0_0_50px_white] md:shadow-[0_0_80px_white]"
        />
  
        {/* inner pulse */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute inset-4 md:inset-5 rounded-full bg-white/20 blur-lg"
        />
      </motion.div>
    );
  };   
  /* ---------------- BOOT SCREEN ---------------- */
  /* ---------------- BOOT SCREEN (MOBILE OPTIMIZED) ---------------- */
if (booting) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden px-6">

      {/* background glow (responsive) */}
      <div className="absolute w-48 md:w-[500px] h-48 md:h-[500px] bg-violet-600 blur-[120px] md:blur-[200px] opacity-20" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center z-10 w-full max-w-md"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-[6px] md:tracking-[10px] mb-6">
          VAULTX
        </h1>

        <div className="text-xs md:text-sm text-slate-400 space-y-1">
          {bootLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="break-words"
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
  /* ---------------- LOCK SCREEN (MOBILE OPTIMIZED) ---------------- */
if (isLocked) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative overflow-hidden px-4">

      {/* unlock animation */}
      {unlocking && (
        <motion.div
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 25, opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 bg-violet-500 z-50 pointer-events-none"
        />
      )}

      {renderBackground()}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/5 p-6 md:p-8 rounded-3xl w-full max-w-sm text-center backdrop-blur-xl border border-white/10 z-10"
      >
        <Shield className="mx-auto mb-4 text-violet-400" size={42} />

        <h1 className="text-2xl md:text-3xl font-bold mb-5">
          Vault Locked
        </h1>

        <input
          type="password"
          value={inputMaster}
          onChange={(e) => {
            setInputMaster(e.target.value);
            setMood(getGuardianMood(e.target.value));
          }}
          className="w-full p-3 md:p-4 bg-black/30 rounded-2xl mb-5 outline-none border border-white/10 text-sm md:text-base"
          placeholder="Master Password"
        />

        {/* strength bar */}
        <div className="mb-5">
          <div className="h-2 md:h-3 rounded-full bg-white/10 overflow-hidden">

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

          <p className="text-xs md:text-sm text-slate-400 mt-2">
            Strength: {strength}
          </p>
        </div>

        {/* avatar */}
        <div className="flex justify-center mb-6 scale-90 md:scale-100">
          {renderGuardianAvatar()}
        </div>

        {/* button */}
        {!master ? (
          <button
            onClick={setInitialMaster}
            className="w-full bg-violet-600 py-3 md:py-4 rounded-2xl hover:bg-violet-500 transition text-sm md:text-base"
          >
            Create Vault
          </button>
        ) : (
          <button
            onClick={unlockVault}
            className="w-full bg-violet-600 py-3 md:py-4 rounded-2xl hover:bg-violet-500 transition text-sm md:text-base"
          >
            Unlock
          </button>
        )}
      </motion.div>
    </div>
  );
}
  
  /* ---------------- MAIN ---------------- */
<div
  className={`min-h-screen w-full flex flex-col md:flex-row text-white relative overflow-x-hidden bg-gradient-to-br ${
    theme === "guardian"
      ? "from-blue-950 via-slate-950 to-black"
      : theme === "shadow"
      ? "from-black via-gray-950 to-black"
      : "from-purple-950 via-black to-indigo-950"
  }`}
>
    {renderBackground()}

    {/* SIDEBAR */}
    <div className="w-full md:w-72 bg-white/5 border-r border-white/10 backdrop-blur-xl p-4 md:p-6 z-10 flex md:block overflow-x-auto md:overflow-visible">
      <div className="flex items-center gap-3 mb-8 min-w-max md:min-w-0">
        <div className="bg-violet-600 p-2 rounded-2xl">
          <Shield />
        </div>

        <h1 className="text-2xl font-bold">
          VaultX
        </h1>
      </div>

      <button
        onClick={lockVault}
        className="text-slate-300 flex gap-2 mb-8 hover:text-white transition min-w-max md:min-w-0"
      >
        <Lock size={16} />
        Lock Vault
      </button>

    </div>

       {/* THEMES */}
<div className="space-y-3 text-sm mb-10 min-w-max md:min-w-0">

<p className="text-slate-400 uppercase tracking-wider">
  Themes
</p>

<div className="flex md:block gap-3 md:gap-0 overflow-x-auto md:overflow-visible">

  <button
    onMouseEnter={() => playSound("hover")}
    onClick={() => setTheme("guardian")}
    className="px-3 py-2 md:px-0 md:py-0 whitespace-nowrap block hover:text-cyan-300 transition"
  >
    🛡️ Guardian
  </button>

  <button
    onMouseEnter={() => playSound("hover")}
    onClick={() => setTheme("shadow")}
    className="px-3 py-2 md:px-0 md:py-0 whitespace-nowrap block hover:text-gray-300 transition"
  >
    ⚫ Shadow
  </button>

  <button
    onMouseEnter={() => playSound("hover")}
    onClick={() => setTheme("neon")}
    className="px-3 py-2 md:px-0 md:py-0 whitespace-nowrap block hover:text-pink-300 transition"
  >
    🔮 Neon
  </button>

</div>
</div>

{/* ---------------- GUARDIANS ---------------- */}
<div className="text-sm mb-10">

  <p className="text-slate-400 uppercase tracking-wider mb-3">
    Guardians
  </p>

  <div className="space-y-2 max-h-[300px] md:max-h-[400px] overflow-y-auto pr-1">

    {guardians.map((g) => (
      <motion.button
        key={g.id}
        onClick={() => {
          setGuardian(g.id);

          if (g.id === "oracle") {
            setMood("warning");
          } else if (g.id === "blazzy") {
            setMood("strong");
          } else {
            setMood("idle");
          }
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={`block w-full text-left px-3 md:px-4 py-2 md:py-3 rounded-xl md:rounded-2xl transition text-sm md:text-base ${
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


{/* ---------------- ACHIEVEMENTS ---------------- */}
<div className="mb-6 md:mb-10">

  <p className="text-slate-400 uppercase tracking-wider mb-3 md:mb-4">
    Achievements
  </p>

  <div className="space-y-2 md:space-y-3">

    {achievements.length === 0 && (
      <div className="text-sm text-slate-500">
        No achievements unlocked.
      </div>
    )}

    {achievements.map((a, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-2 md:p-3 text-xs md:text-sm flex items-center gap-2"
      >
        <Trophy size={14} />
        {a}
      </motion.div>
    ))}

  </div>
</div>


{/* ---------------- MAIN HEADER ---------------- */}
<div className="mb-6 md:mb-8 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">

  {renderGuardianAvatar()}

  <div className="w-full">

    <h2 className="text-2xl md:text-5xl font-black">
      VaultX 🔐
    </h2>

    <p className="text-slate-400 mt-1 md:mt-2 text-sm md:text-lg">
      Active Guardian: {current?.name}
    </p>

    <div className="mt-2 md:mt-3 flex items-center gap-2 text-xs md:text-sm">

      <Sparkles size={14} />

      <p>
        {mood === "strong"
          ? "Guardian energy stabilized."
          : mood === "warning"
          ? "Weak encryption detected."
          : "System monitoring active."}
      </p>
    </div>

    <div className="mt-3 md:mt-4 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-slate-300 backdrop-blur-xl">

      {strength === "Weak" && (
        <p>👁️ Oracle recommends: Add symbols, numbers & uppercase letters.</p>
      )}

      {strength === "Medium" && (
        <p>⚡ Blazzy says: Security improving... almost stabilized.</p>
      )}

      {strength === "Ultra Secure" && (
        <p>🛡️ Aegis approved: Maximum encryption integrity achieved.</p>
      )}

    </div>
  </div>
</div>


{/* ---------------- SEARCH ---------------- */}
<motion.div
  animate={{
    boxShadow:
      search.length > 0
        ? "0px 0px 20px rgba(168,85,247,0.25)"
        : "none",
  }}
  className="flex items-center gap-3 bg-white/5 p-3 md:p-4 rounded-xl md:rounded-2xl mb-6 md:mb-8 backdrop-blur-xl border border-white/10"
>

  <Search size={18} />

  <input
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-transparent outline-none w-full text-sm md:text-base"
    placeholder="Search passwords..."
  />

</motion.div>  

  {/* INPUTS */}
<div className="bg-white/5 p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/10 backdrop-blur-xl mb-6 md:mb-10">

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">

  {/* Website */}
  <input
    value={website}
    onChange={(e) => setWebsite(e.target.value)}
    className="p-3 bg-black/30 rounded-xl outline-none text-sm md:text-base"
    placeholder="Website"
  />

  {/* Username */}
  <input
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    className="p-3 bg-black/30 rounded-xl outline-none text-sm md:text-base"
    placeholder="Username"
  />

  {/* Category */}
  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="p-3 bg-black/30 rounded-xl outline-none text-sm md:text-base"
  >
    {categories.map((cat) => (
      <option key={cat.id} value={cat.id} className="bg-black">
        {cat.label}
      </option>
    ))}
  </select>

  {/* Password */}
  <div className="flex flex-col">

    <input
      value={password}
      onChange={(e) => {
        setPassword(e.target.value);
        setMood(getGuardianMood(e.target.value));
      }}
      className="p-3 bg-black/30 rounded-xl outline-none text-sm md:text-base"
      placeholder="Password"
    />

    {/* Strength Bar */}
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
              : strength === "Ultra Secure"
              ? "100%"
              : "0%",
        }}
      />
    </div>
  </div>

  {/* Button */}
  <button
    onClick={addPassword}
    className="bg-violet-600 rounded-xl flex items-center justify-center gap-2 hover:bg-violet-500 transition py-3 text-sm md:text-base"
  >
    <Plus size={18} />
    Add
  </button>

</div>
</div>      

/* ---------------- CARDS ---------------- */
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">

  {filtered.map((item) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-2xl md:rounded-3xl backdrop-blur-xl relative overflow-hidden"
    >

      {/* Glow effect */}
      <motion.div
        animate={{ x: ["-120%", "120%"] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-0 left-0 w-1/2 h-full bg-white/10 blur-2xl rotate-12"
      />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between mb-2">

        <h3 className="text-base md:text-xl font-bold break-words">
          {item.website}
        </h3>

        <div className="text-[10px] md:text-xs bg-white/10 px-2 py-1 rounded-full whitespace-nowrap">
          {item.category}
        </div>

      </div>

      {/* Username */}
      <p className="text-slate-400 mb-3 md:mb-4 text-sm md:text-base break-words">
        {item.username}
      </p>

      {/* Password */}
      <div className="bg-black/30 p-3 rounded-xl flex items-center justify-between mb-3 md:mb-4 relative z-10">

        <span className="text-sm md:text-base break-all">
          {decode(item.password)}
        </span>

        <button
          onClick={() => copyPassword(decode(item.password))}
          className="ml-2 p-2 hover:bg-white/10 rounded-lg transition"
        >
          <Copy size={16} />
        </button>

      </div>

      {/* Footer */}
      <div className="flex items-center justify-between relative z-10 text-sm">

        <div className="flex items-center gap-1 text-yellow-300">
          <Star size={14} />
          <span className="text-xs md:text-sm">
            {getStrength(decode(item.password))}
          </span>
        </div>

        <button
          onClick={() => deletePassword(item.id)}
          className="text-red-400 flex items-center gap-1 p-2 rounded-lg hover:bg-red-500/10 transition text-xs md:text-sm"
        >
          <Trash2 size={14} />
          Delete
        </button>

      </div>

    </motion.div>
  ))}

</div>      