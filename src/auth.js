// Logica boleana simples
let _authenticated = false

export function isAuthenticated() {
  return _authenticated
}

export function login() {
  _authenticated = true
}

export function logout() {
  _authenticated = false
}