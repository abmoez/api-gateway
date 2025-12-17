
export interface CreateUserData {
    sub: string;
    tenantId: string;
    email: string;
    displayName?: string;
    firstName?: string;
    lastName?: string;
    accessToken?: string;
    refreshToken?: string;
    tokenExpiry?: Date;
    roles: string[];
}

export interface UpdateUserData {
    displayName?: string;
    firstName?: string;
    lastName?: string;
    accessToken?: string;
    refreshToken?: string;
    tokenExpiry?: Date;
    lastLoginAt?: Date;
}

export interface UserProfileResponse {
    id: string;
    email: string;
    displayName: string | null;
    roles: string[];
    tenantId: string;
    createdAt: Date;
    lastLoginAt: Date | null;
}

export interface UserTestInfo {
    id: string;
    email: string;
    displayName: string | null;
    tenantId: string;
    sub: string;
    roles: string[];
}
