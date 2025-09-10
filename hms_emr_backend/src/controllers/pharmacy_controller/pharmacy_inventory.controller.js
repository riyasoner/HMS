const db = require("../../../config/config");
const { Op } = require("sequelize");

const PharmacyInventory = db.pharmacy_inventory;

// Add Inventory Item
const add_inventory_item = async (req, res) => {
  try {
    const { medicationName, batchNumber, stockQuantity, expiryDate, status,reorderThreshold,unit } = req.body;
    const userId = req.user.id;
    const hospitalId = req.user.hospitalId; // ✅ Get hospitalId from logged-in user

    if (!medicationName || !batchNumber || !stockQuantity || !expiryDate || !status) {
      return res.status(400).json({
        status: false,
        message: "Please fill all required fields",
      });
    }

    const newItem = await PharmacyInventory.create({
      hospitalId,
      medicationName,
      batchNumber,
      stockQuantity,
      expiryDate,
      status,
      userId,
      unit,
      reorderThreshold
    });

    return res.status(201).json({
      status: true,
      message: "Inventory item added!",
      data: newItem,
    });
  } catch (error) {
    console.error("Error adding inventory item:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while adding the inventory item.",
      error: error.message,
    });
  }
};

// Get All Inventory Items


const get_all_inventory_items = async (req, res) => {
  try {
    const userType = req.user.userType;
    const userId = req.user.id;
    const hospitalId = req.user.hospitalId;

    const { expiryDate, status, search } = req.query;

    let whereCondition = {};

    // Role-based filtering
    if (userType === "admin") {
      whereCondition.hospitalId = hospitalId;
    } else if (userType === "pharmacist") {
      whereCondition.userId = userId;
    } else {
      return res.status(403).json({
        status: false,
        message: "Unauthorized access. Only admin or pharmacist can access this.",
      });
    }

    // Apply filters
    if (expiryDate) {
      whereCondition.expiryDate = expiryDate;
    }

    if (status) {
      whereCondition.status = status;
    }

    // Apply search (on medicationName and batchNumber)
    if (search) {
      whereCondition[Op.and] = [
        {
          [Op.or]: [
            { medicationName: { [Op.like]: `%${search}%` } },
            { batchNumber: { [Op.like]: `%${search}%` } },
          ]
        }
      ];
    }

    const inventoryItems = await PharmacyInventory.findAll({ where: whereCondition });

    return res.status(200).json({
      status: true,
      message: "Inventory items retrieved successfully.",
      data: inventoryItems,
    });
  } catch (error) {
    console.error("Error fetching inventory items:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching inventory items.",
      error: error.message,
    });
  }
};
// Get Inventory Item by ID
const get_inventory_item_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const inventoryItem = await PharmacyInventory.findByPk(id);

        if (!inventoryItem) {
            return res.status(404).json({
                status: false,
                message: "Inventory item not found.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Inventory item retrieved successfully.",
            data: inventoryItem,
        });
    } catch (error) {
        console.error("Error fetching inventory item:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching the inventory item.",
        });
    }
};

// Update Inventory Item
const update_inventory_item = async (req, res) => {
    try {
        const { id } = req.params;

        const [updated] = await PharmacyInventory.update(req.body, { where: { id } });

        if (!updated) {
            return res.status(404).json({
                status: false,
                message: "Inventory item not found or no changes made.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Inventory item updated successfully.",
        });
    } catch (error) {
        console.error("Error updating inventory item:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while updating the inventory item.",
        });
    }
};

// Delete Inventory Item
const delete_inventory_item = async (req, res) => {
    try {
        const { id } = req.params;

        const inventoryItem = await PharmacyInventory.findByPk(id);
        if (!inventoryItem) {
            return res.status(404).json({
                status: false,
                message: "Inventory item not found.",
            });
        }

        await inventoryItem.destroy();

        return res.status(200).json({
            status: true,
            message: "Inventory item deleted successfully.",
        });
    } catch (error) {
        console.error("Error deleting inventory item:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while deleting the inventory item.",
        });
    }
};

module.exports = {
    add_inventory_item,
    get_all_inventory_items,
    get_inventory_item_by_id,
    update_inventory_item,
    delete_inventory_item
};
