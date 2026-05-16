// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ReaderRegistry {

    struct Reader {
        string readerId;
        string location;
        bool isActive;
    }

    mapping(string => Reader) private readers;
    string[] private readerIds;

    event ReaderAdded(string readerId);
    event ReaderUpdated(string readerId);
    event ReaderDeleted(string readerId);

    function addReader(
        string memory _readerId,
        string memory _location,
        bool _isActive
    ) public {

        require(bytes(readers[_readerId].readerId).length == 0, "Reader exists");

        readers[_readerId] = Reader(_readerId, _location, _isActive);
        readerIds.push(_readerId);

        emit ReaderAdded(_readerId);
    }

    function getReader(string memory _readerId)
        public view returns (Reader memory)
    {
        return readers[_readerId];
    }

    function getAllReaders() public view returns (string[] memory) {
        return readerIds;
    }

    function updateReader(
        string memory _readerId,
        string memory _location,
        bool _isActive
    ) public {

        require(bytes(readers[_readerId].readerId).length != 0, "Not found");

        readers[_readerId].location = _location;
        readers[_readerId].isActive = _isActive;

        emit ReaderUpdated(_readerId);
    }

    function deleteReader(string memory _readerId) public {

    require(bytes(readers[_readerId].readerId).length != 0, "Not found");

    delete readers[_readerId];

    for (uint i = 0; i < readerIds.length; i++) {
        if (keccak256(bytes(readerIds[i])) == keccak256(bytes(_readerId))) {
            readerIds[i] = readerIds[readerIds.length - 1];
            readerIds.pop();
            break;
        }
    }

    emit ReaderDeleted(_readerId);
}

}
