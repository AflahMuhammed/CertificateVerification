const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertificateRegistry", function () {
  it("Should issue and verify a certificate", async function () {
    const CertificateRegistry = await ethers.getContractFactory("CertificateRegistry");
    const registry = await CertificateRegistry.deploy();

    const certId = "CERT-123";
    const dataHash = ethers.id("certificate data");

    // Issue certificate
    await expect(registry.issueCertificate(certId, dataHash))
      .to.emit(registry, "CertificateIssued");

    // Verify certificate
    const cert = await registry.verifyCertificate(certId);
    expect(cert.certId).to.equal(certId);
    expect(cert.dataHash).to.equal(dataHash);
  });
});
