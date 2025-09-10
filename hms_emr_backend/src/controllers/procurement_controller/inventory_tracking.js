const db = require("../../../config/config");

const pharmacy_inventory = db.pharmacy_inventory ;
const lab_inventory = db.lab_inventory ;
const getCombinedInventory = async (req, res) => {
  try {
    // Fetch pharmacy inventory
    const pharmacyData = await pharmacy_inventory.findAll();

    // Format pharmacy inventory
    const formattedPharmacy = pharmacyData.map(item => ({
      id: item.id,
      name: item.medicationName,
      quantity: item.stockQuantity,
      reorderLevel: item.reorderThreshold,
      unit: item.unit,
      expiryDate: item.expiryDate,
      status: item.status,
      category: 'Pharmacy',
      createdAt: item.createdAt
    }));

    // Fetch lab inventory
    const labData = await lab_inventory.findAll();

    // Format lab inventory
    const formattedLab = labData.map(item => ({
      id: item.id,
      name: item.itemName,
      quantity: item.quantity,
      reorderLevel: item.reorderThreshold,
      unit: item.unit,
      expiryDate: item.expiryDate,
      status: item.status,
      category: 'Lab',
      createdAt: item.createdAt
    }));

    // Merge and sort inventory
    const combinedInventory = [...formattedPharmacy, ...formattedLab].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    // Send response with status true
    res.status(200).json({
      status: true,
      message: 'Inventory data fetched successfully.',
      data: combinedInventory
    });
  } catch (err) {
    console.error('Error fetching inventory data:', err);
    res.status(500).json({
      status: false,
      message: 'Failed to fetch inventory data.',
      error: err.message
    });
  }
};

module.exports = {
  getCombinedInventory
};
