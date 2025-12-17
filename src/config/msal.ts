import * as msal from "@azure/msal-node";
import dotenv from "dotenv";
import { OAuthTokenResponse } from "../types/index.js";

dotenv.config();

const config: msal.Configuration = {
    auth: {
        clientId: process.env.CLIENT_ID!,
        authority: `https://login.microsoftonline.com/${process.env.TENANT_ID}`,
        clientSecret: process.env.CLIENT_SECRET!
    }
};

export const pca = new msal.ConfidentialClientApplication(config);

export const SCOPES = ["User.Read.All", "Mail.Read", "Files.Read.All"];

export const getAuthUrl = async (): Promise<string> => {
    return await pca.getAuthCodeUrl({
        scopes: SCOPES,
        redirectUri: process.env.REDIRECT_URI!
    });
};

export const acquireTokenByCode = async (code: string): Promise<OAuthTokenResponse> => {
    const result = await pca.acquireTokenByCode({
        code,
        scopes: SCOPES,
        redirectUri: process.env.REDIRECT_URI!
    });

    if (!result) {
        throw new Error("Failed to acquire token");
    }

    return {
        accessToken: result.accessToken,
        expiresOn: result.expiresOn || undefined,
        account: result.account ? {
            username: result.account.username,
            name: result.account.name || undefined,
            idTokenClaims: result.account.idTokenClaims ? {
                oid: result.account.idTokenClaims.oid || undefined
            } : undefined
        } : undefined,
        tenantId: result.tenantId || ""
    };
};

