
import { router } from "../routes/vehicle.routes.js";
import * as vehicleService from "../services/vehicle.services.js";


export async function getAll(req, res, next) {
    try {
        res.json(await vehicleService.getAll());
    } catch (error) {
        next(error);
    }
}

export async function getById(req, res, next) {
    try {
        const vehicle = await vehicleService.getById(Number(req.params.id));
        res.json(vehicle);
    } catch (error) {
        next(error);
    }
}

export async function create(req, res, next) {
    try {
        const vehicle = await vehicleService.create(req.body);
        res.status(201).json(vehicle);
    } catch (error) {
        next(error);
    }
}

export async function update(req, res, next) {
    try {
        const vehicle = await vehicleService.update(
            Number(req.params.id),
            req.body
        );
        res.json(vehicle);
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

export async function getVehiclesByBrand(req, res, next) {
  try {
    const { brand } = req.query;

    if (!brand) {
      return res.status(400).json({
        message: "La marque est obligatoire"
      });
    }

    const vehicles = await Vehicle.find({
      brand: { $regex: brand, $options: "i" }
    });

    return res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles
    });

  } catch (error) {
    return res.status(500).json({
      message: "Erreur serveur",
      error: error.message
    });
  }
};

export async function getVehiclesByCategory(req, res, next) {
  try {
    const { category } = req.query;

    if (!category) {
      return res.status(400).json({
        message: "La catégorie est obligatoire"
      });
    }

    const vehicles = await Vehicle.find({
      category: { $regex: category, $options: "i" }
    });

    return res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles
    });

  } catch (error) {
    return res.status(500).json({
      message: "Erreur serveur",
      error: error.message
    });
  }
};

export async function getVehiclesByMaxPrice(req, res, next) {
  try {
    const { maxPrice } = req.query;

    if (
      maxPrice === undefined ||
      maxPrice.trim() === "" ||
      !Number.isFinite(Number(maxPrice)) ||
      Number(maxPrice) < 0
    ) {
      return res.status(400).json({
        message: "Veuillez fournir un prix maximal valide"
      });
    }

    const vehicles = await Vehicle.find({
      pricePerDay: {
        $lte: Number(maxPrice)
      }
    });

    return res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles
    });

  } catch (error) {
    return res.status(500).json({
      message: "Erreur serveur",
      error: error.message
    });
  }
};

export async function getVehiclesPaginated(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        message: "Paramètres de pagination invalides"
      });
    }

    const skip = (page - 1) * limit;

    const vehicles = await Vehicle.find()
      .skip(skip)
      .limit(limit);

    const total = await Vehicle.countDocuments();

    return res.status(200).json({
      success: true,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      vehicles
    });

  } catch (error) {
    return res.status(500).json({
      message: "Erreur serveur",
      error: error.message
    });
  }
}

