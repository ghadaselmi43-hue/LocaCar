
import * as vehicleService from "../services/vehicle.services.js";

export async function getAll(req, res, next) {
    try {
        res.json(await vehicleService.getAll(req.query));
    } catch (error) {
        next(error);
    }
}

export async function getById(req, res, next) {
    try {
        res.json(await vehicleService.getById(Number(req.params.id)));
    } catch (error) {
        next(error);
    }
}

export async function create(req, res, next) {
    try {
        res.status(201).json(await vehicleService.create(req.body));
    } catch (error) {
        next(error);
    }
}

export async function update(req, res, next) {
    try {
        res.json(await vehicleService.update(Number(req.params.id), req.body));
    } catch (error) {
        next(error);
    }
}

export async function remove(req, res, next) {
    try {
        await vehicleService.remove(Number(req.params.id));
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}
