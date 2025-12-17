export interface ApiSuccessResponse<T = unknown> {
    success: true;
    data?: T;
    message?: string;
    timestamp?: string;
}

export interface ApiErrorResponse {
    success?: false;
    error: string;
    message?: string;
    statusCode?: number;
}

export interface HealthCheckResponse {
    status: "ok" | "error";
    timestamp: string;
}

export interface GraphProfileData {
    id: string;
    displayName: string;
    mail: string;
    userPrincipalName: string;
    jobTitle?: string;
    officeLocation?: string;
}

export interface GraphMailMessage {
    id: string;
    subject: string;
    bodyPreview: string;
    receivedDateTime: string;
    from: {
        emailAddress: {
            name: string;
            address: string;
        };
    };
}

export interface GraphDriveFile {
    id: string;
    name: string;
    size: number;
    webUrl: string;
    lastModifiedDateTime: string;
}

export interface GraphApiResponse {
    profile: GraphProfileData;
    messages: GraphMailMessage[];
    files: GraphDriveFile[];
}

export interface TestAccessResponse {
    success: true;
    message: string;
    user: import("./user.types.js").UserTestInfo;
    timestamp: string;
}
