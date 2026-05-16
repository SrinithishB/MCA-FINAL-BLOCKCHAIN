require("@nomicfoundation/hardhat-toolbox");
require("events").EventEmitter.defaultMaxListeners = 20;
module.exports = {
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      },
      viaIR: true
    }
  },
  networks: {
    ganache: {
      url: "http://127.0.0.1:8545",
      chainId: 1337,
      gas: 9999999999,
      gasPrice: 0,
      accounts: {
        mnemonic: "scout apple october mention saddle raise pudding spoon under frequent image ask"
      }
      // accounts: [
      //   "0x6e7cde717a5c1ca75d0d05209bbda80e132d6f7641a694df24d0e285c2f4fa42"
      // ]
    }
  }
};
