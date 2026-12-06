
import * as vehicleRepository
    from "../repositories/vehicle.repositories.js";

export async function getAll(query = {}) {
    const allowedParams = new Set(["brand", "category", "maxPrice", "page", "limit"]);
    const unsupportedParam = Object.keys(query).find((key) => !allowedParams.has(key));

    if (unsupportedParam) {
        throw createBadRequest(`Paramètre non pris en charge : ${unsupportedParam}`);
    }

    const where = {};

    if (query.brand !== undefined) {
        const brand = getStringParam(query.brand, "La marque");
        where.marque = { contains: brand };
    }

    if (query.category !== undefined) {
        const category = getStringParam(query.category, "La catégorie").toUpperCase();
        const validCategories = ["ECONOMY", "COMPACT", "SUV", "LUXURY"];
        if (!validCategories.includes(category)) {
            throw createBadRequest("La catégorie doit être ECONOMY, COMPACT, SUV ou LUXURY");
        }
        where.categorie = category;
    }

    if (query.maxPrice !== undefined) {
        const priceParam = getStringParam(query.maxPrice, "Le prix maximal");
        const maxPrice = Number(priceParam);
        if (!Number.isFinite(maxPrice) || maxPrice < 0) {
            throw createBadRequest("Veuillez fournir un prix maximal valide");
        }
        where.prixJournalier = { lte: maxPrice };
    }

    const hasQuery = Object.keys(query).length > 0;
    const isPaginated = query.page !== undefined || query.limit !== undefined;
    let page;
    let limit;
    let skip;

    if (isPaginated) {
        page = query.page === undefined ? 1 : Number(getStringParam(query.page, "page"));
        limit = query.limit === undefined ? 10 : Number(getStringParam(query.limit, "limit"));

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            throw createBadRequest("Paramètres de pagination invalides");
        }

        skip = (page - 1) * limit;
    }

    if (!hasQuery) {
        return vehicleRepository.findAll();
    }

    const [vehicles, total] = await Promise.all([
        vehicleRepository.findAll({ where, skip, take: limit }),
        vehicleRepository.count(where)
    ]);

    return {
        success: true,
        total,
        ...(isPaginated ? { page, limit, totalPages: Math.ceil(total / limit) } : {}),
        vehicles
    };
}

function getStringParam(value, label) {
    if (typeof value !== "string" || value.trim() === "") {
        throw createBadRequest(`${label} est invalide`);
    }
    return value.trim();
}

function createBadRequest(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
}
export async function getById(id) {

    const vehicle =
        await vehicleRepository.findById(id);

    if (!vehicle) {

        const error = new Error(
            "Vehicle introuvable"
        );

        error.statusCode = 404;

        throw error;
    }

    return vehicle;
}
export async function create(data) {

    return vehicleRepository.create(data);
}
export async function update(id, data) {

    await getById(id);

    return vehicleRepository.update(
        id,
        data
    );
}
export async function remove(id) {

    await getById(id);

    await vehicleRepository.remove(id);
}