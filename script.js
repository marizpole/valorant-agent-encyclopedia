const agents = [
  { name: "Jett", role: "Duelist", image: "images/jett.jpg" },
  { name: "Sage", role: "Sentinel", image: "images/sage.png" },
  { name: "Sova", role: "Initiator", image: "images/sova.jpg" },
  { name: "Brimstone", role: "Controller", image: "images/brimstone.png" }
];

const roleInfo = {
  Duelist: {
    maps: ["Ascent", "Haven", "Split"],
    pros: ["High frag potential", "Strong entry power"],
    cons: ["Low utility for team", "High pressure role"]
  },
  Sentinel: {
    maps: ["Bind", "Split", "Icebox"],
    pros: ["Great for defence", "Strong map control"],
    cons: ["Less impact on attack", "Slower playstyle"]
  },
  Initiator: {
    maps: ["Ascent", "Haven", "Breeze"],
    pros: ["Gathers information", "Enables team plays"],
    cons: ["Requires good timing", "Utility dependent"]
  },
  Controller: {
    maps: ["Bind", "Pearl", "Lotus"],
    pros: ["Controls sightlines", "Strong team utility"],
    cons: ["Difficult to master", "Lower frag potential"]
  }
};

const container = document.getElementById("agents-container");
const buttons = document.querySelectorAll(".filters button");

const leftTitle = document.getElementById("left-title");
const leftContent = document.getElementById("left-content");
const rightTitle = document.getElementById("right-title");
const rightContent = document.getElementById("right-content");

function displayAgents(list) {
  container.innerHTML = "";

  list.forEach(agent => {
    const card = document.createElement("div");
    card.className = "agent-card";

    card.innerHTML = `
      <img src="${agent.image}">
      <div class="agent-info">
        <h3>${agent.name}</h3>
        <p>${agent.role}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

function showDefaultInfo() {
  leftTitle.textContent = "Problem";
  leftContent.innerHTML = `<li>Hard to quickly browse and compare Valorant agents</li>`;

  rightTitle.textContent = "Solution";
  rightContent.innerHTML = `
    <li>Built an interactive web app</li>
    <li>Filters agents by role</li>
    <li>Uses JavaScript for interaction</li>
  `;
}

function updateRoleInfo(role) {
  const info = roleInfo[role];

  leftTitle.textContent = "Maps Used";
  leftContent.innerHTML = info.maps.map(map => `<li>${map}</li>`).join("");

  rightTitle.textContent = "Pros & Cons";
  rightContent.innerHTML = `
    <li><strong>Pros:</strong> ${info.pros.join(", ")}</li>
    <li><strong>Cons:</strong> ${info.cons.join(", ")}</li>
  `;
}

displayAgents(agents);
showDefaultInfo();

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const role = button.dataset.role;

    if (role === "All") {
      displayAgents(agents);
      showDefaultInfo();
    } else {
      const filtered = agents.filter(agent => agent.role === role);
      displayAgents(filtered);
      updateRoleInfo(role);
    }
  });
});