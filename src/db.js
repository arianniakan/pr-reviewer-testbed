const users = [
  { id: 1, name: "Ada Lovelace", email: "ada@example.com" },
  { id: 2, name: "Alan Turing", email: "alan@example.com" },
  { id: 3, name: "Grace Hopper", email: "grace@example.com" },
];

function findUserById(id) {
  return users.find((user) => user.id === id) || null;
}

function findUserByName(name) {
  return users.filter((user) => user.name.toLowerCase().includes(name.toLowerCase()));
}

// page is 1-indexed
function paginateUsers(page, pageSize) {
  const start = page * pageSize;
  return users.slice(start, start + pageSize);
}

module.exports = { users, findUserById, findUserByName, paginateUsers };
