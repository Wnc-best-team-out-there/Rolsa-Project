// Calls to the Flask user routes. Vite proxies /api to the backend,
// so relative URLs are used (no hard-coded host, no CORS issues).

async function postToApi(path, params) {
    const query = new URLSearchParams(params).toString()
    const response = await fetch(`/api/${path}?${query}`, {
        method: 'POST',
        credentials: 'include',
    })

    let data = null
    try {
        data = await response.json()
    } catch {
        data = null
    }
    return { ok: response.ok, status: response.status, data }
}

// POST /api/login - the middleware answers true or false
export async function loginUser(username, password) {
    const { ok, data } = await postToApi('login', { user: username, pass: password })
    if (!ok) {
        throw new Error('Could not sign in right now. Please try again later.')
    }
    return data === true
}

// POST /api/signUp - 201 on success, 409 if the account already exists
export async function signUpUser(username, email, password) {
    const { ok, status } = await postToApi('signUp', { user: username, email, pass: password })
    if (status === 409) {
        throw new Error('An account with that username already exists.')
    }
    if (!ok) {
        // The database rejects duplicate usernames with a server error
        throw new Error('Could not create your account. That username may already be taken.')
    }
}

export async function fetchCurrentUser() {
    const response = await fetch('/api/me', { credentials: 'include' })
    if (!response.ok) return null
    return response.json()
}

export async function logoutUser() {
    const res = await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include',
    })
    return res.ok
}