
"use strict";

const scheduleBody = document.querySelector("#schedule-body");

const matches = Array.from({ length: 8 }, (_, index) => {
    const hour = String(10 + index).padStart(2, "0");
    return {
        number: index + 1,
        teams: "Команди ще не визначено",
        date: "2027-02-20",
        time: `${hour}:00`
    };
});

function renderSchedule() {
    if (!scheduleBody) {
        return;
    }

    scheduleBody.replaceChildren();

    for (const match of matches) {
        const row = document.createElement("tr");
        const values = [
            `Матч ${match.number}`,
            match.teams,
            match.date,
            match.time
        ];

        for (const value of values) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
        }

        scheduleBody.append(row);
    }
}

renderSchedule();