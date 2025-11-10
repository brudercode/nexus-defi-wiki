class AuthAgent {
  verifySignature(signature) {
    // In the future, this will verify a Web3 signature
    console.log('Verifying signature:', signature);
    return true;
  }
}

module.exports = AuthAgent;
