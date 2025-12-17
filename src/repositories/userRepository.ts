import prisma from "../config/database.js";
import { User } from "@prisma/client";
import { CreateUserData, UpdateUserData } from "../types/index.js";
import { IUserRepository } from "../interfaces/index.js";

class UserRepository implements IUserRepository {
    async findById(id: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { id }
        });
    }

    async findBySub(sub: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { sub }
        });
    }

    async findByEmail(email: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { email }
        });
    }

    async create(data: CreateUserData): Promise<User> {
        return prisma.user.create({
            data: {
                ...data,
                lastLoginAt: new Date()
            }
        });
    }

    async update(id: string, data: UpdateUserData): Promise<User> {
        return prisma.user.update({
            where: { id },
            data
        });
    }

    async upsertBySubject(sub: string, data: CreateUserData): Promise<User> {
        return prisma.user.upsert({
            where: { sub },
            update: {
                displayName: data.displayName,
                accessToken: data.accessToken,
                refreshToken: data.refreshToken,
                tokenExpiry: data.tokenExpiry,
                roles: data.roles,
            },
            create: {
                ...data,
                lastLoginAt: new Date()
            }
        });
    }

    async delete(id: string): Promise<void> {
        await prisma.user.delete({
            where: { id }
        });
    }
}

export default new UserRepository();

