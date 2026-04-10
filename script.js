let roles = [];
let current = 0;
let revealed = false;

function getRoleConfig() {
  return {
    mafia: {
      count: +document.getElementById("mafiaCount").value,
      label: "😈 Mafia",
      enabled: true,
    },
    doctor: {
      count: +document.getElementById("doctorCount").value,
      label: "🩺 Doctor",
      enabled: document.getElementById("doctorToggle").checked,
    },
    detective: {
      count: +document.getElementById("detectiveCount").value,
      label: "🕵️ Detective",
      enabled: document.getElementById("detectiveToggle").checked,
    },
  };
}

function startGame() {
  const playerCount = +document.getElementById("playerCount").value;
  const config = getRoleConfig();

  roles = [];

  let totalSpecialRoles = 0;

  Object.values(config).forEach(role => {
    if (!role.enabled) return;

    if (role.count < 0) role.count = 0;

    totalSpecialRoles += role.count;

    for (let i = 0; i < role.count; i++) {
      roles.push(role.label);
    }
  });

  if (totalSpecialRoles > playerCount) {
    alert("Too many special roles!");
    return;
  }

  while (roles.length < playerCount) {
    roles.push("🙂 Villager");
  }

  shuffle(roles);

  document.getElementById("setup").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");

  current = 0;
  updateCard();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function updateCard() {
  document.getElementById("playerLabel").textContent =
    `Player ${current + 1}`;

  document.getElementById("roleText").textContent = roles[current];

  const card = document.querySelector(".card");
  card.classList.remove("flip");

  document.getElementById("nextBtn").classList.add("hidden");

  document.querySelector(".card-front").textContent =
    `Pass to Player ${current + 1}`;

  revealed = false;
}

function revealRole() {
  if (revealed) return;

  document.querySelector(".card").classList.add("flip");
  document.getElementById("nextBtn").classList.remove("hidden");

  if (navigator.vibrate) navigator.vibrate(50);

  revealed = true;
}

function nextCard() {
  const card = document.querySelector(".card");

  card.classList.remove("flip");
  document.getElementById("nextBtn").classList.add("hidden");

  setTimeout(() => {
    current++;

    if (current >= roles.length) {
      document.getElementById("playerLabel").textContent = "Done 🎉";
      card.style.display = "none";
      return;
    }

    updateCard();
  }, 600);
}

function toggleRoleInput(toggleId, inputId) {
  const enabled = document.getElementById(toggleId).checked;
  document.getElementById(inputId).disabled = !enabled;
}