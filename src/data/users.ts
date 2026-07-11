interface User {
  id: string;
  email: string;
  password: string;
  name: string;
}

// Dev serverda xotirada saqlanadi. Real backend ulanganda bu fayl o'chadi.
const users: User[] = [
  { id: '1', email: 'demo@lab.edu', password: 'demo1234', name: 'Demo Researcher' },
];

export function findUser(email: string, password: string) {
  return users.find((u) => u.email === email && u.password === password) ?? null;
}

export function createUser(email: string, password: string, name: string) {
  if (users.some((u) => u.email === email)) return null;
  const user: User = { id: String(users.length + 1), email, password, name };
  users.push(user);
  return user;
}
