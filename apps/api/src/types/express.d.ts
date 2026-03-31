import { Wallet } from "ethers";
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email?: string;
        username?: string;
        Wallet?: Wallet;
        nonce?: string;
      };
    }
  }
}
export {};
