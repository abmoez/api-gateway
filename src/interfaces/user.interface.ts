/**
 * User repository interface
 * 
 * Defines the contract for user data access operations
 */

import { User } from "@prisma/client";
import { CreateUserData, UpdateUserData } from "../types/index.js";

/**
 * Interface for user repository implementations
 */
export interface IUserRepository {
    /**
     * Finds a user by their internal ID
     * @param id - Internal user ID (UUID)
     */
    findById(id: string): Promise<User | null>;

    /**
     * Finds a user by their Microsoft subject ID (OID)
     * @param sub - Microsoft OID
     */
    findBySub(sub: string): Promise<User | null>;

    /**
     * Finds a user by their email address
     * @param email - User's email address
     */
    findByEmail(email: string): Promise<User | null>;

    /**
     * Creates a new user in the database
     * @param data - User creation data
     */
    create(data: CreateUserData): Promise<User>;

    /**
     * Updates an existing user
     * @param id - Internal user ID
     * @param data - Fields to update
     */
    update(id: string, data: UpdateUserData): Promise<User>;

    /**
     * Creates or updates a user based on their Microsoft subject ID
     * @param sub - Microsoft OID
     * @param data - User data
     */
    upsertBySubject(sub: string, data: CreateUserData): Promise<User>;

    /**
     * Deletes a user from the database
     * @param id - Internal user ID
     */
    delete(id: string): Promise<void>;
}
