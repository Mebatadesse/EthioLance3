
const {
    getContractById,
    acceptContract,
} = require("./contract.service");

const { createNotification } = require("../notifications/notification.service");

const acceptContractController = async (req, res) => {
    const contractId = Number(req.params.contractId);

    if (!Number.isInteger(contractId) || contractId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid contract ID",
        });
    }

    const contract = await getContractById(contractId);

    if (!contract) {
        return res.status(404).json({
            success: false,
            message: "Contract not found",
        });
    }

    if (contract.freelancerId !== req.user.userId) {
        return res.status(403).json({
            success: false,
            message: "Only the assigned freelancer can accept this contract",
        });
    }

    if (contract.status !== "PENDING") {
        return res.status(400).json({
            success: false,
            message: "This contract is no longer pending",
        });
    }

    const updatedContract = await acceptContract(contractId);

    // Notify the client that the freelancer accepted the contract
    try {
        await createNotification({
            recipientId: contract.clientId,
            type: "CONTRACT_ACCEPTED",
            title: "Contract accepted",
            message: `The freelancer has accepted your contract for "${contract.job.title}".`,
            relatedId: contract.id,
            relatedType: "CONTRACT",
        });
    } catch (error) {
        console.error("Failed to create contract acceptance notification:", error);
    }

    return res.status(200).json({
        success: true,
        message: "Contract accepted successfully. You can now start working.",
        contract: updatedContract,
    });
};

module.exports = {
    acceptContractController,
};
