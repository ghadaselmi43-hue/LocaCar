import prisma from "../database/prisma.js";

export function findAll({ where, skip, take } = {}) {
    return prisma.vehicle.findMany({
        ...(where ? { where } : {}),
        ...(skip !== undefined ? { skip } : {}),
        ...(take !== undefined ? { take } : {}),
        orderBy: { id: "asc" }
    });
}

export function count(where) {
    return prisma.vehicle.count({ where });
}

export function findById(id) {
    return prisma.vehicle.findUnique({
        where: {
            id: id
        }
    });
}

export function create(data) {
    return prisma.vehicle.create({
        data: data
    });
}

export function update(id, data) {
    return prisma.vehicle.update({
        where: {
            id: id
        },
        data: data
    });
}

export function remove(id) {
    return prisma.vehicle.delete({
        where: {
            id: id
        }
    });
}