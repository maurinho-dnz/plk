export interface User {
    id: string;
    username: string;
    email: string;
    createdAt: Date;
}

export interface LabResult {
    id: string;
    testName: string;
    result: string;
    date: Date;
    userId: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    username: string;
    email: string;
    password: string;
}