const Spacebear = artifacts.require('Spacebear');
module.exports = function (deployer) {
  return deployer.deploy(Spacebear);
};
