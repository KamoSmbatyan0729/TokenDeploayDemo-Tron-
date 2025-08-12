const BenjaminToken = artifacts.require("BenjaminToken");

module.exports = async function(callback) {
  try {
    const instance = await BenjaminToken.deployed();

    const accounts = await web3.eth.getAccounts(); // TronBox injects web3
    const owner = accounts[0]; // or hardcode: 'T...'

    const amountToMint = 1000; // Token amount
    console.log(`Minting ${amountToMint} BENJ to ${owner}...`);

    await instance.mint(owner, amountToMint, { from: owner });

    const balance = await instance.balanceOf(owner);
    console.log(`New balance of ${owner}: ${balance.toString()}`);

    callback();
  } catch (err) {
    console.error("Minting failed:", err);
    callback(err);
  }
};
