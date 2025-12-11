const Spacebear = artifacts.require('Spacebear');
module.exports = function (deployer, network, accounts) {
    const initialOwner = accounts && accounts.length > 0 ? accounts[0] : undefined;
    return deployer.deploy(Spacebear, initialOwner);
}