// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract HelloWorld {
    string public message = "Hello World!";
    
    function setMessage(string memory _newMessage) public {
        message = _newMessage;
    }
}
