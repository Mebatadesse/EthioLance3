
const crypto = require("crypto");
const prisma = require("../config/prisma");

const {
    uploadFile,
    deleteFile,
    getSignedUrl,
} = require("../services/storage.service");

const EXPERIENCE_BUCKET = "experience-documents";

const generateExperiencePath = (userId, experienceId) =>
    `${userId}/experiences/${experienceId}.pdf`;

const getExperiences = async (userId) => {
    const experiences = await prisma.freelancerExperience.findMany({
        where: {
            freelancerProfile: { userId },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return Promise.all(
        experiences.map(async (experience) => ({
            ...experience,
            attachmentDownloadUrl: await getSignedUrl(
                EXPERIENCE_BUCKET,
                generateExperiencePath(userId, experience.id)
            ).catch(() => null),
        }))
    );
};

const createExperience = async (userId, experienceData, file) => {
    const freelancerProfile = await prisma.freelancerProfile.findUnique({
        where: { userId },
    });

    if (!freelancerProfile) return null;

    const {
        jobTitle,
        company,
        location,
        description,
        startDate,
        endDate,
        isCurrent,
    } = experienceData;

    const experience = await prisma.freelancerExperience.create({
        data: {
            freelancerProfileId: freelancerProfile.id,
            jobTitle,
            company,
            location,
            description,
            startDate: startDate ? new Date(startDate) : null,
            endDate: endDate ? new Date(endDate) : null,
            isCurrent: isCurrent === true || isCurrent === "true",
        },
    });

    if (file) {
        const filePath = generateExperiencePath(userId, experience.id);

        try {
            await uploadFile(EXPERIENCE_BUCKET, filePath, file);
        } catch (error) {
            await prisma.freelancerExperience.delete({
                where: { id: experience.id },
            });
            throw error;
        }
    }

    return experience;
};

const updateExperience = async (
    userId,
    experienceId,
    experienceData,
    file
) => {
    const existingExperience = await prisma.freelancerExperience.findFirst({
        where: {
            id: experienceId,
            freelancerProfile: { userId },
        },
    });

    if (!existingExperience) return null;

    const {
        jobTitle,
        company,
        location,
        description,
        startDate,
        endDate,
        isCurrent,
    } = experienceData;

    const data = {};

    if (jobTitle !== undefined) data.jobTitle = jobTitle;
    if (company !== undefined) data.company = company;
    if (location !== undefined) data.location = location;
    if (description !== undefined) data.description = description;

    if (startDate !== undefined) {
        data.startDate = startDate ? new Date(startDate) : null;
    }

    if (endDate !== undefined) {
        data.endDate = endDate ? new Date(endDate) : null;
    }

    if (isCurrent !== undefined) {
        data.isCurrent = isCurrent === true || isCurrent === "true";
    }

    const updatedExperience = await prisma.freelancerExperience.update({
        where: { id: experienceId },
        data,
    });

    if (file) {
        const filePath = generateExperiencePath(userId, experienceId);

        await deleteFile(EXPERIENCE_BUCKET, filePath).catch(() => {});
        await uploadFile(EXPERIENCE_BUCKET, filePath, file);
    }

    return updatedExperience;
};

const deleteExperience = async (userId, experienceId) => {
    const existingExperience = await prisma.freelancerExperience.findFirst({
        where: {
            id: experienceId,
            freelancerProfile: { userId },
        },
    });

    if (!existingExperience) return null;

    const deletedExperience = await prisma.freelancerExperience.delete({
        where: { id: experienceId },
    });

    const filePath = generateExperiencePath(userId, experienceId);

    await deleteFile(EXPERIENCE_BUCKET, filePath).catch(() => {});

    return deletedExperience;
};

module.exports = {
    getExperiences,
    createExperience,
    updateExperience,
    deleteExperience,
};
