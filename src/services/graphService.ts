import { Client } from "@microsoft/microsoft-graph-client";
import { IGraphService } from "../interfaces/index.js";
import { GraphProfileData, GraphMailMessage, GraphDriveFile } from "../types/index.js";

class GraphService implements IGraphService {
    private getClient(accessToken: string): Client {
        return Client.init({
            authProvider: async () => accessToken
        });
    }

    async getProfile(accessToken: string): Promise<GraphProfileData> {
        const client = this.getClient(accessToken);
        return await client.api("/me").get();
    }

    async getMessages(accessToken: string, top: number = 5): Promise<GraphMailMessage[]> {
        const client = this.getClient(accessToken);
        const response = await client.api(`/me/messages?$top=${top}`).get();
        return response.value;
    }

    async getDriveFiles(accessToken: string): Promise<GraphDriveFile[]> {
        const client = this.getClient(accessToken);
        const response = await client.api("/me/drive/root/children").get();
        return response.value;
    }
}

export default new GraphService();

