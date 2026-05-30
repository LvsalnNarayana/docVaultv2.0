export class ApiError extends Error {
  constructor(message, { status, statusText, url, body } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.statusText = statusText
    this.url = url
    this.body = body
  }

  static async fromResponse(response, url) {
    let body = null
    const contentType = response.headers.get('content-type') ?? ''

    try {
      if (contentType.includes('application/json')) {
        body = await response.json()
      } else {
        body = await response.text()
      }
    } catch {
      body = null
    }

    const message =
      (typeof body === 'object' && body?.message) ||
      `Request failed with status ${response.status}`

    return new ApiError(message, {
      status: response.status,
      statusText: response.statusText,
      url,
      body,
    })
  }
}
