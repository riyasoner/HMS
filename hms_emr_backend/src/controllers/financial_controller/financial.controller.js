const { Claim } = require('../models');

// Create a new claim
exports.createClaim = async (req, res) => {
  try {
    const claimData = req.body;

    // You can also add role-based validation here
    // e.g., if (req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });

    const newClaim = await Claim.create(claimData);
    return res.status(201).json({ message: 'Claim created successfully', data: newClaim });
  } catch (error) {
    console.error('Error creating claim:', error);
    return res.status(500).json({ message: 'Failed to create claim', error });
  }
};

// Get all claims
exports.getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.findAll();
    return res.status(200).json({ data: claims });
  } catch (error) {
    console.error('Error fetching claims:', error);
    return res.status(500).json({ message: 'Failed to fetch claims', error });
  }
};

// Get single claim by ID
exports.getClaimById = async (req, res) => {
  try {
    const { id } = req.params;
    const claim = await Claim.findByPk(id);

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    return res.status(200).json({ data: claim });
  } catch (error) {
    console.error('Error fetching claim:', error);
    return res.status(500).json({ message: 'Failed to fetch claim', error });
  }
};

// Update claim
exports.updateClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Claim.update(req.body, {
      where: { id }
    });

    if (updated[0] === 0) {
      return res.status(404).json({ message: 'Claim not found or no change detected' });
    }

    return res.status(200).json({ message: 'Claim updated successfully' });
  } catch (error) {
    console.error('Error updating claim:', error);
    return res.status(500).json({ message: 'Failed to update claim', error });
  }
};

// Delete claim
exports.deleteClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Claim.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    return res.status(200).json({ message: 'Claim deleted successfully' });
  } catch (error) {
    console.error('Error deleting claim:', error);
    return res.status(500).json({ message: 'Failed to delete claim', error });
  }
};
