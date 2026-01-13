// SPDX-License-Identifier: MIT
pragma solidity 0.8.4;
contract MedicineAuthenticity{
    address public admin; 
    constructor(){
        admin = msg.sender; 

    }
    modifier onlyAdmin(){
        require(msg.sender == admin, "Only admin allowed");
        _;
    }
    mapping(address => bool) public isManufacturer; 
    mapping(address => bool) public isDistributor; 
    mapping(address => bool) public isRetailer; 

    function registerManufacturer(address _addr) public onlyAdmin {
        isManufacturer[_addr] = true; 
    }
    function registerDistributor(address _addr) public onlyAdmin {
        isDistributor[_addr] = true; 
    }
    function registerRetailer(address _addr) public onlyAdmin {
        isRetailer[_addr] = true; 
    }
    enum Status {
        Created,
        AtDistributor, 
        AtRetailer
    }

    struct Step {
        address actor; 
        string role; 
        uint256 timestamp; 
    }
    struct Medicine {
        bool exists; 
        Status status; 
        Step[] history; 
    }

    mapping(string => Medicine) private medicines; 

    function createMedicine(string memory _medicineId) public {
        require(isManufacturer[msg.sender], "Not a manufacturer"); 
        require(!medicines[_medicineId].exists, "medicine already exits");

        Medicine storage med = medicines[_medicineId]; 
        med.exists = true; 
        med.status = Status.Created;

        med.history.push(
            Step(msg.sender, "Manufacturer", block.timestamp)
        );
    }

    function confirmDistributor(string memory _medicineId) public {
        require(isDistributor[msg.sender], "Not a distributor");
        require(medicines[_medicineId].exists, "Medicine not found");
        require(medicines[_medicineId].status == Status.Created, "Invalid supply chain order");

        medicines[_medicineId].status = Status.AtDistributor; 
        medicines[_medicineId].history.push(
            Step(msg.sender, "Distributor", block.timestamp)
        ); 
    }
    function confirmRetailer(string memory _medicineId) public {
        require(isRetailer[msg.sender], "Not a retailer");
        require(medicines[_medicineId].exists, "Medicine not found");
        require(medicines[_medicineId].status == Status.AtDistributor, "Invalid supply chain order");

        medicines[_medicineId].status = Status.AtRetailer; 
        medicines[_medicineId].history.push(Step(msg.sender, "Retailer", block.timestamp)); 
    }

    function getMedicineHistory(string memory _medicineId) public view returns (
        bool exists, 
        Status status, 
        Step[] memory history
    ){
        Medicine storage med = medicines[_medicineId]; 
        return (med.exists, med.status, med.history);
    }
}