const HDWalletProvider = require('@truffle/hdwallet-provider');

// Private key kamu
const privateKey = 'ce6bbae4bcb048c306a413ff433c80ca150f4a2c135294b8f661f7516b2e6d4a';

// Alchemy Sepolia URL
const alchemyUrl = 'https://eth-sepolia.g.alchemy.com/v2/lYCKO2iXP2s1hy-uZ2vjlAZYOe5eeK13';

module.exports = {
  networks: {
    sepolia: {
      provider: () => new HDWalletProvider({
        privateKeys: [privateKey],
        providerOrUrl: alchemyUrl
      }),
      network_id: 11155111,
      gas: 5500000,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    },
  },

  // Tambahkan plugin dan API key
  plugins: ['truffle-plugin-verify'],

  api_keys: {
    etherscan: 'B12S8K5I7QKHJ3EKQEXZY9MEYUV745PDDN'
  },

  compilers: {
    solc: {
      version: "0.8.0",
    }
  }
};
