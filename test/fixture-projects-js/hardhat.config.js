/** @type import('hardhat/config').HardhatUserConfig */
export const plugins = [];

export const solidity = {
  version: "0.8.20",
  settings: {
    optimizer: {
      enabled: true,
      runs: 200,
    },
    evmVersion: "paris",
  },
};

