const db = require('../../../config/config');
const order  = db.order;
const { Op } = require('sequelize'); // Ensure this is imported

// Create new order item
exports.createOrder = async (req, res) => {
  try {
    const {
      vendor_name,
      order_date,
      delivery_status,
      inventory_type,
      inventory_id,
      quantity,
      unit_price,
      total_price,
    } = req.body;

    const userId = req.user?.id; // logged-in user id
    const hospitalId = req.user?.hospitalId; // user's hospital id

    if (!userId || !hospitalId) {
      return res.status(401).json({
        status: false,
        message: 'Unauthorized: User or hospital information missing',
      });
    }

    const newOrder = await order.create({
      vendor_name,
      order_date,
      delivery_status,
      inventory_type,
      inventory_id,
      quantity,
      unit_price,
      total_price,
      userId: userId,
      hospitalId: hospitalId,
    });

    return res.status(201).json({
      status: true,
      message: 'Order created successfully',
      data: newOrder,
    });
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({
      status: false,
      message: 'Failed to create order',
    });
  }
};
// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, vendor_name, delivery_status, order_date } = req.query;
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(401).json({
        status: false,
        message: 'Unauthorized: Hospital information missing',
      });
    }

    const whereClause = {
      hospitalId: hospitalId,
    };

    // Case-insensitive vendor name filter
    if (vendor_name) {
      whereClause.vendor_name = { [Op.like || Op.like]: `%${vendor_name}%` };
    }

    if (delivery_status) {
      whereClause.delivery_status = delivery_status;
    }

    // Handle exact or range filter for order_date
    if (typeof order_date === 'string') {
      // Exact date match
      const dateOnly = new Date(order_date);
      const nextDay = new Date(dateOnly);
      nextDay.setDate(nextDay.getDate() + 1);

      whereClause.order_date = {
        [Op.gte]: dateOnly,
        [Op.lt]: nextDay,
      };
    } else if (typeof order_date === 'object' && order_date.start && order_date.end) {
      // Range filter if frontend sends as: ?order_date[start]=YYYY-MM-DD&order_date[end]=YYYY-MM-DD
      whereClause.order_date = {
        [Op.between]: [new Date(order_date.start), new Date(order_date.end)],
      };
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows: orders } = await order.findAndCountAll({
      where: whereClause,
      limit: parseInt(limit),
      offset,
      order: [['order_date', 'DESC']],
    });

    return res.status(200).json({
      status: true,
      message: 'Orders retrieved successfully',
      data: orders,
      pagination: {
        totalRecords: count,
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    return res.status(500).json({
      status: false,
      message: 'Failed to retrieve orders',
    });
  }
};
// Get one order by ID
exports.getOrderById = async (req, res) => {
  try {
    const id = req.params.id;
    const foundOrder = await order.findByPk(id);

    if (!foundOrder) {
      return res.status(404).json({
        status: false,
        message: 'Order not found',
      });
    }

    return res.status(200).json({
      status: true,
      message: 'Order retrieved successfully',
      data: foundOrder,
    });
  } catch (error) {
    console.error('Get order by ID error:', error);
    return res.status(500).json({
      status: false,
      message: 'Failed to retrieve order',
    });
  }
};

// Update order by ID
exports.updateOrder = async (req, res) => {
  try {
    const id = req.params.id;
    const orderToUpdate = await order.findByPk(id);

    if (!orderToUpdate) {
      return res.status(404).json({
        status: false,
        message: 'Order not found',
      });
    }

    const {
      vendor_name,
      order_date,
      delivery_status,
      inventory_type,
      inventory_id,
      quantity,
      unit_price,
      total_price,
    } = req.body;

    await orderToUpdate.update({
      vendor_name,
      order_date,
      delivery_status,
      inventory_type,
      inventory_id,
      quantity,
      unit_price,
      total_price,
    });

    return res.status(200).json({
      status: true,
      message: 'Order updated successfully',
      data: orderToUpdate,
    });
  } catch (error) {
    console.error('Update order error:', error);
    return res.status(500).json({
      status: false,
      message: 'Failed to update order',
    });
  }
};

// Delete order by ID
exports.deleteOrder = async (req, res) => {
  try {
    const id = req.params.id;
    const orderToDelete = await order.findByPk(id);

    if (!orderToDelete) {
      return res.status(404).json({
        status: false,
        message: 'Order not found',
      });
    }

    await orderToDelete.destroy();

    return res.status(200).json({
      status: true,
      message: 'Order deleted successfully',
    });
  } catch (error) {
    console.error('Delete order error:', error);
    return res.status(500).json({
      status: false,
      message: 'Failed to delete order',
    });
  }
};



exports.getOrderSummary = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId;

        if (!hospitalId) {
            return res.status(400).json({
                status: false,
                message: "hospitalId is required"
            });
        }

        // Total Purchase Orders
        const totalOrders = await db.order.count({
            where: { hospitalId }
        });

        // Total Pending Orders
        const pendingOrders = await db.order.count({
            where: {
                hospitalId,
                delivery_status: 'pending'
            }
        });

        // Total Completed Orders (delivered)
        const completedOrders = await db.order.count({
            where: {
                hospitalId,
                delivery_status: 'delivered'
            }
        });

        // Total Cancelled Orders
        const cancelledOrders = await db.order.count({
            where: {
                hospitalId,
                delivery_status: 'cancelled'
            }
        });

        // Total Expenditure (Sum of total_price)
        const totalExpenditure = await db.order.sum('total_price', {
            where: { hospitalId }
        }) || 0;

        return res.status(200).json({
            status: true,
            message: "Order summary fetched successfully",
            data: {
                totalOrders,
                pendingOrders,
                completedOrders,
                cancelledOrders,
                totalExpenditure
            }
        });

    } catch (error) {
        console.error("Error in getOrderSummary:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
