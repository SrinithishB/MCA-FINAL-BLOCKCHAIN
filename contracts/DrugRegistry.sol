// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DrugRegistry {

    struct Drug {
        string rfidTag;
        string drugName;
        string batchNumber;
        string manufacturerName;
        string manufactureDate;
        string expiryDate;
        string description;
        bool requiresColdStorage;
        bool isCompromised;
        int temperatureMin;
        int temperatureMax;
        int humidityMax;
    }

    mapping(string => Drug) private drugs;
    string[] private drugTags;

    event DrugAdded(string rfidTag);
    event DrugCompromised(string rfidTag, bool status);

    function addDrug(
        string memory _rfidTag,
        string memory _drugName,
        string memory _batchNumber,
        string memory _manufacturerName,
        string memory _manufactureDate,
        string memory _expiryDate,
        string memory _description,
        bool _requiresColdStorage,
        bool _isCompromised,
        int _temperatureMin,
        int _temperatureMax,
        int _humidityMax
    ) public {

        require(bytes(drugs[_rfidTag].rfidTag).length == 0, "Drug exists");

        drugs[_rfidTag] = Drug(
            _rfidTag,
            _drugName,
            _batchNumber,
            _manufacturerName,
            _manufactureDate,
            _expiryDate,
            _description,
            _requiresColdStorage,
            _isCompromised,
            _temperatureMin,
            _temperatureMax,
            _humidityMax
        );

        drugTags.push(_rfidTag);

        emit DrugAdded(_rfidTag);
    }

    function getDrug(string memory _rfidTag)
        public view returns (Drug memory)
    {
        return drugs[_rfidTag];
    }

    function getAllTags() public view returns(string[] memory){
        return drugTags;
    }

    // ✅ ADD THIS FUNCTION
    function setCompromised(string memory _rfidTag, bool _status) public {
        require(bytes(drugs[_rfidTag].rfidTag).length != 0, "Drug not found");

        drugs[_rfidTag].isCompromised = _status;

        emit DrugCompromised(_rfidTag, _status);
    }
}