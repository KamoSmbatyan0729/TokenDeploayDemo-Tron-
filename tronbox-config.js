module.exports = {
  networks: {
    shasta: {
      // ⚠️ Replace with your actual private key (testnet only!)
      privateKey: 'a40dd4b105ec7b357d6af6196f464029438506b16fb61a1e6f37430f661858fb',
      consume_user_resource_percent: 30,
      fee_limit: 1000000000,
      fullHost: "https://api.shasta.trongrid.io",
      network_id: "*"
    }
  }, 

  compilers: {
    solc: {
      version: "0.8.0" // ✅ or the version you used in your contract
    }
  }
};
