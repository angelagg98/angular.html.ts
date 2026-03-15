


export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'player' | 'manager';
    isActive: boolean;
    phone?: string; // Campo opcional
}