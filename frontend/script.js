const userList = document.getElementById("user-list");
const userForm = document.getElementById("user-form");
const message = document.getElementById("message");

let editingUserId = null;

// GET: Retrieve users
async function fetchUsers() {
    try {
        const response = await fetch("/api/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        userList.innerHTML = "";

        users.forEach(user => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.department}</td>
                <td>
                    <button onclick="editUser(${user.id})">Edit</button>
                    <button onclick="deleteUser(${user.id})">Delete</button>
                </td>
            `;

            userList.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        message.textContent = error.message;
    }
}

// CREATE: Add or UPDATE: Edit user
userForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value
    };

    const method = editingUserId ? "PUT" : "POST";

    const url = editingUserId
        ? `/api/users/${editingUserId}`
        : "/api/users";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Operation failed");
        }

        message.textContent = editingUserId
            ? "User updated successfully!"
            : "User added successfully!";

        message.style.color = "green";

        userForm.reset();
        editingUserId = null;

        userForm.querySelector("button").textContent = "Add User";

        fetchUsers();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});

// UPDATE: Load user details into form
async function editUser(id) {
    try {
        const response = await fetch("/api/users");

        const users = await response.json();

        const user = users.find(user => user.id === id);

        if (!user) {
            throw new Error("User not found");
        }

        document.getElementById("name").value = user.name;
        document.getElementById("email").value = user.email;
        document.getElementById("department").value = user.department;

        editingUserId = id;

        userForm.querySelector("button").textContent = "Update User";

        message.textContent = `Editing user ${user.name}`;

    } catch (error) {
        message.textContent = error.message;
    }
}

// DELETE: Remove user
async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    try {
        const response = await fetch(`/api/users/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to delete user");
        }

        message.textContent = "User deleted successfully!";
        message.style.color = "green";

        fetchUsers();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}

// Load users when page opens
fetchUsers();
