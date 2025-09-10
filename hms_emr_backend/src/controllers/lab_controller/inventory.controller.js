const { Op } = require('sequelize');
const db = require('../../../config/config');
const LabInventory = db.lab_inventory;
const Admin = db.user;
const Lab =db.lab;
// ✅ Add Inventory Item
const addInventory = async (req, res) => {
    try {
        const { itemName, itemType, description, label, quantity, reorderThreshold, unit, status, labId,expiryDate } = req.body;

        // ✅ Check user type and assign labId accordingly
        let assignedLabId = labId;  // Use provided labId by default

        if (req.user.userType === "lab") {
            assignedLabId = req.user.id;   // Assign user ID if lab user
        }

        const newItem = await LabInventory.create({
            itemName,
            itemType,
            description,
            label,
            quantity,
            reorderThreshold,
            unit,
            status,
            labId: assignedLabId,
            expiryDate
        });

        return res.status(201).json({
            status: true,
            message: 'Inventory item added successfully',
            data: newItem
        });

    } catch (error) {
        console.error('Error adding inventory:', error);
        return res.status(500).json({
            status: false,
            message: 'Failed to add inventory item',
            error: error.message
        });
    }
};



const getAllInventory = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = '' } = req.query;
        const offset = (page - 1) * limit;

        let labIds = [];

        // ✅ Admin Logic: Fetch labs by hospitalId
        if (req.user.userType === "admin") {
            const admin = await Admin.findOne({
                where: { id: req.user.id }
            });

            if (!admin) {
                return res.status(404).json({
                    status: false,
                    message: "Admin not found"
                });
            }

            const hospitalId = admin.hospitalId;

            // ✅ Find all labs under the hospital
            const labs = await Lab.findAll({
                where: { hospitalId },
                attributes: ['id']
            });

            labIds = labs.map(lab => lab.id);

            // If no labs are found, return empty result
            if (labIds.length === 0) {
                return res.status(200).json({
                    status: true,
                    message: 'No labs found under this hospital',
                    data: [],
                    pagination: {
                        totalRecords: 0,
                        totalPages: 0,
                        currentPage: parseInt(page),
                        limitPerPage: parseInt(limit)
                    }
                });
            }
        }

        // ✅ Filtering Logic Based on User Type
        const whereCondition = {
            [Op.and]: [
                req.user.userType === "lab"
                    ? { labId: req.user.id }                      // Lab: Only their own inventory
                    : req.user.userType === "admin"
                        ? { labId: { [Op.in]: labIds } }          // Admin: Inventory from all labs under the hospital
                        : { createdBy: req.user.id },             // Other users: Only their own inventory
                {
                    [Op.or]: [
                        { itemName: { [Op.like]: `%${search}%` } },
                        { itemType: { [Op.like]: `%${search}%` } },
                        { label: { [Op.like]: `%${search}%` } }
                    ]
                }
            ]
        };

        // ✅ Fetch Inventory with Pagination
        const { count, rows: inventory } = await LabInventory.findAndCountAll({
            where: whereCondition,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        return res.status(200).json({
            status: true,
            message: 'Inventory items retrieved successfully',
            data: inventory,
            pagination: {
                totalRecords: count,
                totalPages: Math.ceil(count / limit),
                currentPage: parseInt(page),
                limitPerPage: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Error fetching inventory:', error);
        return res.status(500).json({
            status: false,
            message: 'Failed to fetch inventory items',
            error: error.message
        });
    }
};

// ✅ Get Single Inventory Item by ID
const getInventoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const inventoryItem = await LabInventory.findByPk(id);

        if (!inventoryItem) {
            return res.status(404).json({
                status: false,
                message: 'Inventory item not found'
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Inventory item retrieved successfully',
            data: inventoryItem
        });

    } catch (error) {
        console.error('Error fetching inventory by ID:', error);
        return res.status(500).json({
            status: false,
            message: 'Failed to fetch inventory item',
            error: error.message
        });
    }
};


// ✅ Update Inventory Item
const updateInventory = async (req, res) => {
    try {
        const { id } = req.params;
        const { itemName, itemType, description, label, quantity, reorderThreshold, unit, status, labId, supplierId } = req.body;

        const inventoryItem = await LabInventory.findByPk(id);

        if (!inventoryItem) {
            return res.status(404).json({
                status: false,
                message: 'Inventory item not found'
            });
        }

        await inventoryItem.update({
            itemName,
            itemType,
            description,
            label,
            quantity,
            reorderThreshold,
            unit,
            status,
            labId,
            supplierId
        });

        return res.status(200).json({
            status: true,
            message: 'Inventory item updated successfully',
            data: inventoryItem
        });

    } catch (error) {
        console.error('Error updating inventory:', error);
        return res.status(500).json({
            status: false,
            message: 'Failed to update inventory item',
            error: error.message
        });
    }
};


// ✅ Delete Inventory Item
const deleteInventory = async (req, res) => {
    try {
        const { id } = req.params;

        const inventoryItem = await LabInventory.findByPk(id);

        if (!inventoryItem) {
            return res.status(404).json({
                status: false,
                message: 'Inventory item not found'
            });
        }

        await inventoryItem.destroy();

        return res.status(200).json({
            status: true,
            message: 'Inventory item deleted successfully'
        });

    } catch (error) {
        console.error('Error deleting inventory:', error);
        return res.status(500).json({
            status: false,
            message: 'Failed to delete inventory item',
            error: error.message
        });
    }
};


// ✅ Check Low Stock
const checkLowStock = async (req, res) => {
    try {
        const lowStockItems = await LabInventory.findAll({
            where: {
                quantity: { [Op.lt]: sequelize.col('reorderThreshold') }  // Quantity < reorderThreshold
            }
        });

        return res.status(200).json({
            status: true,
            message: 'Low stock items fetched successfully',
            data: lowStockItems
        });

    } catch (error) {
        console.error('Error checking low stock:', error);
        return res.status(500).json({
            status: false,
            message: 'Failed to fetch low stock items',
            error: error.message
        });
    }
};

module.exports = {
    addInventory,
    getAllInventory,
    getInventoryById,
    updateInventory,
    deleteInventory,
    checkLowStock
};
