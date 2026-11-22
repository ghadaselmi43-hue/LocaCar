
import * as vehicleRepository
    from "../repositories/vehicle.repositories.js";

export async function getAll() {

    return vehicleRepository.findAll();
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