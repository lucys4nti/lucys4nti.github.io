const KEYWORDS = [
  { num: "00", kw: "HARNESS", cat: "tech", title: "Top 3 Open-Source LLM Harnesses" },
  { num: "01", kw: "OSINT", cat: "cyber", title: "Top 3 Free OSINT Tools" },
  { num: "02", kw: "PASSKEY", cat: "cyber", title: "Ditch SMS 2FA & Account Lockdown" },
  { num: "03", kw: "NMAP", cat: "cyber", title: "Scan 65,535 Ports in 3s (RustScan)" },
  { num: "04", kw: "WIFI", cat: "cyber", title: "Public Wi-Fi & WireGuard Lockdown" },
  { num: "05", kw: "VAULT", cat: "cyber", title: "Top 3 Open-Source Password Vaults" },
  { num: "06", kw: "BREACH", cat: "cyber", title: "Email Leak Audit & Alias Isolation" },
  { num: "07", kw: "WIPE", cat: "cyber", title: "Why Deleted Files Aren't Gone" },
  { num: "08", kw: "SANDBOX", cat: "cyber", title: "Top 3 Free Malware Sandboxes" },
  { num: "09", kw: "PHISHING", cat: "cyber", title: "Homograph Lookalike URL Defense" },
  { num: "10", kw: "TAILS", cat: "cyber", title: "Untraceable Privacy USB (Tails OS)" },
  { num: "11", kw: "HOMELAB", cat: "cyber", title: "Top 3 Self-Hosted Security Tools" },
  { num: "12", kw: "EXIF", cat: "cyber", title: "Strip Hidden GPS Data From Photos" },
  { num: "13", kw: "ENTROPY", cat: "cyber", title: "Why Passphrases Beat Short Passwords" },
  { num: "14", kw: "PRIVACY", cat: "cyber", title: "Top 3 Audited Privacy Extensions" },
  { num: "15", kw: "SECRETS", cat: "cyber", title: "Stop GitHub API Key Leaks (Gitleaks)" },
  { num: "16", kw: "LOCALAI", cat: "tech", title: "Top 3 Local LLM Runners" },
  { num: "17", kw: "SSD", cat: "tech", title: "Why Full SSDs Slow Down 5x" },
  { num: "18", kw: "CLI", cat: "tech", title: "Top 3 Rust CLI Superpowers" },
  { num: "19", kw: "DNS", cat: "tech", title: "2-Minute Encrypted DNS Fix" },
  { num: "20", kw: "SELFHOST", cat: "tech", title: "Top 3 Self-Hosted Google Alternatives" },
  { num: "21", kw: "QUIC", cat: "tech", title: "Why HTTP/3 Replaced TCP" },
  { num: "22", kw: "DOCKER", cat: "tech", title: "Day-1 Docker Homelab Stack" },
  { num: "23", kw: "GIT", cat: "tech", title: "How Git Works Under the Hood" },
  { num: "24", kw: "CODECLI", cat: "tech", title: "Top 3 Terminal AI Coding Agents" },
  { num: "25", kw: "RAM", cat: "tech", title: "Dual-Channel RAM & XMP Tuning" },
  { num: "26", kw: "MONITOR", cat: "tech", title: "Top 3 Tools Better Than Task Manager" },
  { num: "27", kw: "MCP", cat: "tech", title: "MCP Explained (USB-C for AI)" },
  { num: "28", kw: "LINUX", cat: "tech", title: "Top 3 Linux Distros for Old Laptops" },
  { num: "29", kw: "WASM", cat: "tech", title: "How WebAssembly Runs Desktop Apps" },
  { num: "30", kw: "AUTOMATE", cat: "tech", title: "Top 3 Open-Source Zapier Alternatives" },
];

const grid = document.getElementById("kw-grid");
const search = document.getElementById("kw-search");
const count = document.getElementById("kw-count");
let activeCat = "all";

function render() {
  const q = search.value.trim().toLowerCase();
  const list = KEYWORDS.filter((item) => {
    if (activeCat !== "all" && item.cat !== activeCat) return false;
    if (!q) return true;
    return `${item.kw} ${item.title} ${item.num}`.toLowerCase().includes(q);
  });

  count.textContent = `${list.length} guide${list.length === 1 ? "" : "s"}`;
  grid.innerHTML = list
    .map(
      (item) => `
      <a class="kw-card" href="https://lucys4nti.github.io/LucyS4nti-Guides/#${item.kw}" target="_blank" rel="noopener">
        <div class="kw-card-top">
          <span class="kw-badge">#${item.kw}</span>
          <span class="kw-num">Guide ${item.num} ↗</span>
        </div>
        <div class="kw-title">${item.title}</div>
      </a>
    `,
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  });
});

search.addEventListener("input", render);

const copyBtn = document.getElementById("copy-btn");
const installCmd = document.getElementById("install-cmd");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(installCmd.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1600);
  } catch {
    copyBtn.textContent = "Select & Ctrl+C";
  }
});

render();
