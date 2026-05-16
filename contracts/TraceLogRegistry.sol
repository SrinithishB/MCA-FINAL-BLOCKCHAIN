// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TraceLogRegistry {

    struct TraceLog {
        string rfidTag;
        string readerId;
        int temperature;
        int humidity;
        bool violated;
        uint timestamp;
    }

    // Private storage (avoid automatic array getter)
    TraceLog[] private logs;

    event LogAdded(
        string rfidTag,
        string readerId,
        int temperature,
        int humidity,
        bool violated,
        uint timestamp
    );

    function addLog(
        string memory _rfidTag,
        string memory _readerId,
        int _temperature,
        int _humidity,
        bool _violated
    ) public {

        logs.push(
            TraceLog(
                _rfidTag,
                _readerId,
                _temperature,
                _humidity,
                _violated,
                block.timestamp
            )
        );

        emit LogAdded(
            _rfidTag,
            _readerId,
            _temperature,
            _humidity,
            _violated,
            block.timestamp
        );
    }

    // Total count (very important for stats)
    function totalLogs() public view returns (uint) {
        return logs.length;
    }

    // Get single log (safe for Web3.py)
    function getLog(uint index) public view returns (
        string memory,
        string memory,
        int,
        int,
        bool,
        uint
    ) {
        require(index < logs.length, "Invalid index");

        TraceLog memory l = logs[index];

        return (
            l.rfidTag,
            l.readerId,
            l.temperature,
            l.humidity,
            l.violated,
            l.timestamp
        );
    }
}