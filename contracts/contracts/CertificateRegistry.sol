// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateRegistry {
    struct Certificate {
        string certId;
        bytes32 dataHash;
        address issuer;
        uint256 timestamp;
    }

    mapping(string => Certificate) public certificates;

    event CertificateIssued(string certId, bytes32 dataHash, address issuer, uint256 timestamp);

    function issueCertificate(string memory _certId, bytes32 _dataHash) public {
        require(certificates[_certId].timestamp == 0, "Certificate already exists");

        certificates[_certId] = Certificate({
            certId: _certId,
            dataHash: _dataHash,
            issuer: msg.sender,
            timestamp: block.timestamp
        });

        emit CertificateIssued(_certId, _dataHash, msg.sender, block.timestamp);
    }

    function verifyCertificate(string memory _certId) public view returns (Certificate memory) {
        require(certificates[_certId].timestamp != 0, "Certificate does not exist");
        return certificates[_certId];
    }
}
