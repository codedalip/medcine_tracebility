const MedicineAuthenticity = artifacts.require("MedicineAuthenticity");

module.exports = function (deployer) {
  deployer.deploy(MedicineAuthenticity);
};
