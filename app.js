"use strict";

const form = document.querySelector("#team-form");
const message = document.querySelector("#message");
const teamList = document.querySelector("#team-list");

const STORAGE_KEY = "campus-cup-teams";

function loadTeams() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(stored)) {
      return [];
    }

    return stored.filter(
      (team) =>
        team &&
        typeof team.name === "string" &&
        Array.isArray(team.players) &&
        team.players.length === 5 &&
        team.players.every((player) => typeof player === "string")
    );
  } catch {
    return [];
  }
}

const teams = loadTeams();

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "error" : "success";
}

function renderTeams() {
  teamList.replaceChildren();

  if (teams.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Заявок поки немає.";
    teamList.append(empty);
    return;
  }

  for (const team of teams) {
    const card = document.createElement("article");
    card.className = "team-card";

    const title = document.createElement("h3");
    title.textContent = team.name;

    const status = document.createElement("p");
    status.textContent = "Статус: очікує розгляду";

    const roster = document.createElement("ol");

    for (const player of team.players) {
      const item = document.createElement("li");
      item.textContent = player;
      roster.append(item);
    }

    card.append(title, status, roster);
    teamList.append(card);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.teamName.value.trim();
  const players = form.elements.players.value
    .split(/\r?\n/)
    .map((player) => player.trim())
    .filter(Boolean);

  if (!name) {
    showMessage("Вкажіть назву команди.", true);
    return;
  }

  if (players.length !== 5) {
    showMessage("У команді має бути рівно 5 гравців.", true);
    return;
  }

  const normalizedPlayers = players.map((player) =>
    player.toLowerCase()
  );

  if (new Set(normalizedPlayers).size !== 5) {
    showMessage("Гравці в команді не повинні повторюватися.", true);
    return;
  }

  const nameExists = teams.some(
    (team) => team.name.toLowerCase() === name.toLowerCase()
  );

  if (nameExists) {
    showMessage("Команда з такою назвою вже подала заявку.", true);
    return;
  }

  teams.push({ name, players });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
    } catch {
        teams.pop();
        showMessage(
        "Не вдалося зберегти заявку. Перевірте налаштування сховища браузера.",
        true
    );
  return;
}
  renderTeams();
  form.reset();
  showMessage("Заявку подано на розгляд.");
});

renderTeams();