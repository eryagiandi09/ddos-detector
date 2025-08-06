// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DDoSDetector {
    struct SuspiciousActivity {
        string ip;
        uint256 timestamp;
        string description;
    }

    SuspiciousActivity[] public activities;
    address public admin;

    // ✅ Tambahkan event
    event SuspiciousLogged(string ip, uint256 timestamp, string description);

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can log");
        _;
    }

    function logSuspicious(string memory _ip, string memory _desc) public onlyAdmin {
        activities.push(SuspiciousActivity(_ip, block.timestamp, _desc));

        // ✅ Emit event agar muncul di Etherscan
        emit SuspiciousLogged(_ip, block.timestamp, _desc);
    }

    function getActivityCount() public view returns (uint256) {
        return activities.length;
    }

    function getActivity(uint256 index) public view returns (string memory, uint256, string memory) {
        require(index < activities.length, "Invalid index");
        SuspiciousActivity memory activity = activities[index];
        return (activity.ip, activity.timestamp, activity.description);
    }
}
