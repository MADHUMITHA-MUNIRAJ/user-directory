const API = "https://jsonplaceholder.typicode.com/users";

const grid = document.querySelector("#grid");
const statusEl = document.querySelector("#status");
const search = document.querySelector("#search");
const sortBtn = document.querySelector("#sortBtn");
const retryBtn = document.querySelector("#retryBtn");

let users = [];
let sortOrder = "asc";

async function loadUsers() {
    statusEl.textContent = "Loading...";
    grid.innerHTML = "";
    retryBtn.hidden = true;

    try {
        const res = await fetch(API);

        if (!res.ok) {
            throw new Error("Server replied " + res.status);
        }

        users = await res.json();

        displayUsers();

    } catch (err) {
        grid.innerHTML = "";
        statusEl.textContent = "Could not load users: " + err.message;
        retryBtn.hidden = false;
    }
}

