import prisma from "../database/prisma.js";

export function findAll() {
    return prisma.vehicle.findMany();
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