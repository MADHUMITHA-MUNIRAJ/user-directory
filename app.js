const API = "https://jsonplaceholder.typicode.com/users";
const grid = document.querySelector("#grid");
const statusEl = document.querySelector("#status");
const search = document.querySelector("#search");
let users = [];
async function loadUsers() {
statusEl.textContent = "Loading...";
try {
const res = await fetch(API);
if (!res.ok) throw new Error("Server replied " + res.status);
users = await res.json();
render(users);
} catch (err) {
grid.innerHTML = "";
statusEl.textContent = "Could not load users: " + err.message;
}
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
<p>${u.email}</p>
<p>${u.company.name}</p>
<small>${u.address.city}</small>
</article>`).join("");
}
search.addEventListener("input", () => {
const q = search.value.trim().toLowerCase();
render(users.filter(u => u.name.toLowerCase().includes(q)));
});
loadUsers();