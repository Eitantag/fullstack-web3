import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import dotenv from "dotenv";
import { task } from "hardhat/config";
dotenv.config();

task("accounts", "Prints the list of accounts", async (_, hre) => {
  const signers = await hre.ethers.getSigners();
  for (const s of signers) console.log(s.address);
});

function cleanPK(v: string = "") {
  // מסיר גרשיים, רווחים, תווים בלתי־מודפסים ומנרמל 0x יחיד
  let s = v
    .replace(/['"]/g, "")
    .trim()
    .replace(/\u200B|\u200C|\u200D|\uFEFF/g, "");
  if (s && !s.startsWith("0x")) s = "0x" + s;
  return s;
}

const PRIVATE_KEY = cleanPK(process.env.PRIVATE_KEY);
const ALCHEMY_URL = (process.env.ALCHEMY_URL || "").trim();

const config: HardhatUserConfig = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: ALCHEMY_URL,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
    localhost: { url: "http://127.0.0.1:8545" },
  },
};
export default config;
