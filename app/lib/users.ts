type User = {
  id: string
  name: string
  email: string
  password: string
}

declare global {
  var __users: User[] | undefined
}

const users: User[] = global.__users ?? (global.__users = [
  { id: '1', name: 'Rahaf', email: 'rahafashraf@gmail.com', password: '123456789' },
])

export function findUserByEmail(email: string) {
  return users.find((u) => u.email === email) || null
}

export function createUser(name: string, email: string, password: string) {
  const newUser = { id: Date.now().toString(), name, email, password }
  users.push(newUser)
  return newUser
}