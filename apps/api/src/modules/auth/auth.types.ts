export interface AuthUser {
  // Define the structure of an authenticated user
  id: string; // Unique identifier for the user
  email: string; // User's email address
  walletAddress?: string; // Optional wallet address
  nonce: string; // Nonce for authentication
  role?: "USER" | "ADMIN"; // Optional role of the user
}
