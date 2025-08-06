const DDoSDetector = artifacts.require("DDoSDetector");

module.exports = function (deployer) {
  deployer.deploy(DDoSDetector);
};
