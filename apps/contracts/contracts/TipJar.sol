// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract TipJar {
    event TipReceived(address indexed sender, address indexed recipient, uint256 amount, string message);
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function tip(address payable recipient, string calldata message) external payable {
        require(msg.value > 0, "Must send ETH");
        require(recipient != address(0), "Invalid recipient");

        // שליחת הטיפ
        (bool ok, ) = recipient.call{ value: msg.value }("");
        require(ok, "Transfer failed");

        emit TipReceived(msg.sender, recipient, msg.value, message);
    }

    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }

    function withdraw(address payable to) external {
        require(msg.sender == owner, "Only owner can withdraw");
        require(address(this).balance > 0, "Nothing to withdraw");
        (bool ok, ) = to.call{ value: address(this).balance }("");
        require(ok, "Withdraw failed");
    }
}
