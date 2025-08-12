// migrations/2_deploy_token.js
const BenjaminToken = artifacts.require("BenjaminToken");

module.exports = function (deployer) {
  deployer.deploy(BenjaminToken, 1000); // Initial supply: 1,000,000 BENJ
};
