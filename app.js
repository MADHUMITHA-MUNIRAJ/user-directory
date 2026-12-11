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

function displayUsers() {
    const q = search.value.trim().toLowerCase();

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(q)
    );

    const sortedUsers = [...filteredUsers].sort((a, b) => {
        return sortOrder === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });

    render(sortedUsers);
}

function render(list) {
    if (list.length === 0) {
        grid.innerHTML = "";
        statusEl.textContent = "No users found.";
        return;
    }

    statusEl.textContent = list.length + " user(s)";

    grid.innerHTML = list.map(u => `
        <article class="card">
            <h3>${u.name}</h3>

            <p>
                Email:
                <a href="mailto:${u.email}">${u.email}</a>
            </p>

            <p>
                Company: ${u.company.name}
            </p>

            <p>
                Website:
                <a href="https://${u.website}" target="_blank" rel="noopener noreferrer">
                    ${u.website}
                </a>
            </p>

            <small>City: ${u.address.city}</small>
        </article>
    `).join("");
}

search.addEventListener("input", displayUsers);

sortBtn.addEventListener("click", () => {
    sortOrder = sortOrder === "asc" ? "desc" : "asc";

    sortBtn.textContent = sortOrder === "asc"
        ? "Sort A-Z"
        : "Sort Z-A";

    displayUsers();
});

retryBtn.addEventListener("click", loadUsers);

loadUsers();