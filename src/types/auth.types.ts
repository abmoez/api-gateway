export interface JwtPayload {
    userId: string;
    sub: string;
    tenantId: string;
    email: string;
    roles: string[];
}

export interface AuthResult {
    user: import("@prisma/client").User;
    token: string;
}

export interface OAuthTokenResponse {
    accessToken: string;
    expiresOn?: Date;
    account?: {
        username: string;
        name?: string;
        idTokenClaims?: {
            oid?: string;
        };
    };
    tenantId: string;
}
