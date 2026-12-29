// Central API helper for the VisionCross Flask backend.
// Authentication uses an HTTP-only cookie named `token`.

const configuredApiBase = process.env.NEXT_PUBLIC_API_BASE_URL

export const API_BASE = (
  configuredApiBase ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : '')
).replace(/\/+$/, '')

// Get backend URL and ensure it is configured.
function getApiUrl(path) {
  if (!API_BASE) {
    throw new Error('NEXT_PUBLIC_API_BASE_URL is not configured')
  }

  return `${API_BASE}${path}`
}

// Custom API error class.
export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
    this.name = 'ApiError'
  }
}

// Parse API response.
async function parse(res) {
  const text = await res.text()

  try {
    return text ? JSON.parse(text) : {}
  } catch {
    return { message: text }
  }
}

// GET request.
export async function apiGet(path) {
  const res = await fetch(getApiUrl(path), {
    method: 'GET',
    credentials: 'include',
  })

  const data = await parse(res)

  if (!res.ok) {
    throw new ApiError(
      res.status,
      data?.message || 'Request failed'
    )
  }

  return data
}

// JSON request (POST, PUT, PATCH, DELETE, etc.).
export async function apiJson(path, method, body) {
  const res = await fetch(getApiUrl(path), {
    method,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = await parse(res)

  if (!res.ok) {
    throw new ApiError(
      res.status,
      data?.message || 'Request failed'
    )
  }

  return data
}

// FormData request (file uploads).
export async function apiForm(path, form) {
  const res = await fetch(getApiUrl(path), {
    method: 'POST',
    credentials: 'include',
    body: form,
  })

  const data = await parse(res)

  if (!res.ok) {
    throw new ApiError(
      res.status,
      data?.message || 'Request failed'
    )
  }

  return data
}
