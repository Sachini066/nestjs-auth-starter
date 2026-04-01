export declare enum Role {
    USER = "user",
    ADMIN = "admin"
}
export declare class User {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: Role;
    refreshToken: string | null;
    createdAt: Date;
    updatedAt: Date;
}
