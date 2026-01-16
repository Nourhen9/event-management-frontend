export interface Notification {
    id: number;
    message: string;
    timestamp: Date;
    readStatus: boolean;
    user: { id: number }; // Changed from userId: number to reflect backend User object
}
