/**
 * Application constants
 * 
 * Centralized location for all application-wide constants
 */

/**
 * Public paths that don't require authentication
 */
export const PUBLIC_PATHS = ["/login", "/auth/redirect", "/health"] as const;

/**
 * Default JWT expiration time
 */
export const DEFAULT_JWT_EXPIRES_IN = "24h";

/**
 * Cookie configuration
 */
export const COOKIE_CONFIG = {
    TOKEN_NAME: "token",
    MAX_AGE_MS: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
} as const;

/**
 * Microsoft Graph API scopes
 */
export const MS_GRAPH_SCOPES = [
    "User.Read.All",
    "Mail.Read",
    "Files.Read.All"
] as const;

/**
 * Default user roles
 */
export const DEFAULT_USER_ROLES = ["User"] as const;

/**
 * Pagination defaults
 */
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
    DEFAULT_MESSAGES_LIMIT: 5,
} as const;

/**
 * HTTP Status codes (commonly used)
 */
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
    NOT_AUTHENTICATED: "Not authenticated",
    USER_NOT_FOUND: "User not found",
    AUTHORIZATION_CODE_REQUIRED: "Authorization code is required",
    AUTHENTICATION_FAILED: "Authentication failed",
    NO_ACCESS_TOKEN: "No Microsoft access token available",
    INTERNAL_SERVER_ERROR: "Internal server error",
    FAILED_TO_GENERATE_LOGIN_URL: "Failed to generate login URL",
    FAILED_TO_GET_PROFILE: "Failed to get profile",
    FAILED_TO_FETCH_GRAPH_API: "Failed to fetch from Microsoft Graph API",
    FAILED_TO_LOAD_DASHBOARD: "Failed to load dashboard",
    NOT_FOUND: "Not found",
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
    PROTECTED_ENDPOINT_ACCESS: "You have successfully accessed the protected endpoint!",
} as const;
