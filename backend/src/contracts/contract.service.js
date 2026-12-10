const prisma = require("../config/prisma");

const getContractById = async (contractId) => {
    const contract = await prisma.contract.findUnique({
        where: {
            id: contractId,
        },
    });

    return contract;
};

const acceptContract = async (contractId) => {
    return await prisma.$transaction(async (tx) => {
        const contract = await tx.contract.findUnique({
            where: {
                id: contractId,
            },
        });

        if (!contract) {
            throw new Error("Contract not found");
        }

        if (contract.status !== "PENDING") {
            throw new Error("This contract is no longer pending");
        }

        const proposal = await tx.proposal.findUnique({
            where: {
                id: contract.proposalId,
            },
            select: {
                jobId: true,
            },
        });

        if (!proposal) {
            throw new Error("Related proposal not found");
        }

        const updatedContract = await tx.contract.update({
            where: {
                id: contractId,
            },
            data: {
                status: "ACTIVE",
                startDate: new Date(),
            },
        });

        await tx.job.update({
            where: {
                id: proposal.jobId,
            },
            data: {
                status: "IN_PROGRESS",
            },
        });

        return updatedContract;
    });
};

module.exports = {
    getContractById,
    acceptContract,
};