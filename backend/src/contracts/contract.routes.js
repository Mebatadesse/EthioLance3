const express = require("express");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

const { acceptContractController } = require("./contract.controller");

const router = express.Router();

router.put(
    "/:contractId/accept",
    authenticate,
    authorize("FREELANCER"),
    acceptContractController
);

module.exports = router;