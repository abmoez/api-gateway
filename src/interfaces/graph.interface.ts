/**
 * Microsoft Graph service interface
 * 
 * Defines the contract for Microsoft Graph API operations
 */

import { GraphProfileData, GraphMailMessage, GraphDriveFile } from "../types/index.js";

/**
 * Interface for Microsoft Graph service implementations
 */
export interface IGraphService {
    /**
     * Retrieves the user's profile from Microsoft Graph
     * @param accessToken - Microsoft access token
     */
    getProfile(accessToken: string): Promise<GraphProfileData>;

    /**
     * Retrieves the user's recent email messages
     * @param accessToken - Microsoft access token
     * @param top - Maximum number of messages to retrieve
     */
    getMessages(accessToken: string, top?: number): Promise<GraphMailMessage[]>;

    /**
     * Retrieves files from the user's OneDrive root folder
     * @param accessToken - Microsoft access token
     */
    getDriveFiles(accessToken: string): Promise<GraphDriveFile[]>;
}
