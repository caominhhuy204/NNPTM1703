const fs = require("fs");
const path = require("path");

const keyDir = path.join(__dirname, "..", "keys");
const privateKeyPath = path.join(keyDir, "jwtRS256.key");
const publicKeyPath = path.join(keyDir, "jwtRS256.key.pub");

module.exports = {
    privateKey: fs.readFileSync(privateKeyPath, "utf8"),
    publicKey: fs.readFileSync(publicKeyPath, "utf8")
};
