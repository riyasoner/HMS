const { Op, fn, col, literal, Sequelize } = require("sequelize");
const db = require("../../../config/config")
const Appointment = db.appointment;
const Patient = db.patient;
const TelemedicineAppointments = db.telemedicineAppointment;
const bed = db.bed;
const sequelize = db.sequelize;
const PharmacyBilling = db.pharmacy_billing;
const Bed = db.bed;
const Lab = db.lab;

exports.getWeeklyPatientFlow = async (req, res) => {
  try {
    // Get current date and start of the week (Monday)
    const today = new Date();
    const startOfWeek = new Date();
    startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const appointments = await Appointment.findAll({
      attributes: [
        [fn('DAYNAME', col('appointmentDate')), 'day'],
        [fn('COUNT', col('id')), 'count'],
      ],
      where: {
        appointmentDate: {
          [Op.between]: [startOfWeek, endOfWeek],
        },
      },
      group: [fn('DAYNAME', col('appointmentDate'))],
      raw: true,
    });

    // Ensure all days are included (even if count = 0)
    const allDays = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
    const result = allDays.map(day => {
      const found = appointments.find(appt => appt.day.toUpperCase() === day);
      return {
        day: day.charAt(0) + day.slice(1).toLowerCase(), // Format: "Monday"
        count: found ? parseInt(found.count) : 0,
      };
    });

    res.status(200).json({ data: result, Status: true });
  } catch (error) {
    console.error("Error in patient flow chart:", error);
    res.status(500).json({ message: "Failed to fetch patient flow data" });
  }
};

exports.getDashboardSummary = async (req, res) => {
  try {
    const hospitalId = req.user.hospitalId;

    const totalPatients = await Patient.count({ where: { hospitalId } });
    const totalAppointments = await Appointment.count({ where: { hospitalId } });
    const telemedicineAppointments = await TelemedicineAppointments.count({ where: { hospitalId } });
    const bed = await Bed.count({ where: { hospitalId, status: "available" } });

    res.status(200).json({
      totalPatients,
      totalAppointments,
      telemedicineAppointments,
      bed,
      status: true
    });
  } catch (error) {
    console.error("Dashboard Summary Error:", error);
    res.status(500).json({
      message: "Failed to fetch dashboard summary",
      error: error.message,
      status: false
    });
  }
};

exports.getBedSummary = async (req, res) => {
  try {
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: hospitalId missing from user.",
      });
    }

    // Use Sequelize count + group
    const bedStats = await bed.findAll({
      where: { hospitalId },
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('status')), 'count'],
      ],
      group: ['status'],
    });

    // Format data
    const summary = {
      total: 0,
      available: 0,
      occupied: 0,
      maintenance: 0,
      cleaning: 0,
    };

    bedStats.forEach(item => {
      const status = item.dataValues.status;
      const count = parseInt(item.dataValues.count);

      summary.total += count;

      if (status === 'available') summary.available = count;
      if (status === 'occupied') summary.occupied = count;
      if (status === 'maintenance') summary.maintenance = count;
      if (status === 'cleaning') summary.cleaning = count;
    });

    return res.status(200).json({
      status: true,
      message: "Bed summary fetched successfully.",
      data: summary,
    });

  } catch (error) {
    console.error("Bed Summary Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while fetching bed summary.",
    });
  }
};

exports.getPharmacyBillingSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: hospitalId missing from user.",
      });
    }

    const today = new Date();
    const defaultStartDate = new Date();
    defaultStartDate.setDate(today.getDate() - 30);

    const whereClause = {
      hospitalId,
      billingDate: {}
    };

    // Apply startDate or default
    if (startDate) {
      whereClause.billingDate[Op.gte] = new Date(startDate);
    } else {
      whereClause.billingDate[Op.gte] = defaultStartDate;
    }

    // Apply endDate or today
    if (endDate) {
      whereClause.billingDate[Op.lte] = new Date(endDate);
    } else {
      whereClause.billingDate[Op.lte] = today;
    }

    const summary = await PharmacyBilling.findAll({
      where: whereClause,
      attributes: [
        [fn('DATE', col('billingDate')), 'date'],
        [fn('SUM', col('totalAmount')), 'totalSales']
      ],
      group: [fn('DATE', col('billingDate'))],
      order: [[fn('DATE', col('billingDate')), 'ASC']],
      raw: true
    });

    return res.status(200).json({
      status: true,
      message: "Pharmacy billing summary fetched successfully.",
      data: summary
    });

  } catch (error) {
    console.error("Pharmacy Billing Summary Error:", error);
    return res.status(500).json({
      status: false,
      message: "Error fetching pharmacy billing summary."
    });
  }
};

exports.getTestPieChartData = async (req, res) => {
  try {
    const { groupBy = 'status', fromDate, toDate } = req.query;

    const whereClause = {};
    if (fromDate && toDate) {
      whereClause.testDate = {
        [Op.between]: [new Date(fromDate), new Date(toDate)]
      };
    }

    const results = await db.test.findAll({
      attributes: [
        [sequelize.col(groupBy), 'label'],
        [sequelize.fn('COUNT', sequelize.col('*')), 'value']
      ],
      where: whereClause,
      group: [groupBy]
    });

    const chartData = results.map(item => ({
      label: item.dataValues.label,
      value: parseInt(item.dataValues.value)
    }));

    res.status(200).json({
      status: true,
      message: 'Pie chart data fetched successfully',
      data: chartData
    });
  } catch (error) {
    console.error('Error generating pie chart data:', error);
    res.status(500).json({
      status: false,
      message: 'Failed to generate pie chart data',
      error: error.message
    });
  }
};

exports.getLabBarChart = async (req, res) => {
  try {
    const hospitalId = req.user.hospitalId;

    const whereClause = {};
    if (hospitalId) whereClause.hospitalId = hospitalId;

    const labCounts = await Lab.findAll({
      attributes: [
        [col('labType'), 'label'],
        [fn('COUNT', col('*')), 'count']
      ],
      where: whereClause,
      group: ['labType']
    });

    const chartData = labCounts.map(row => ({
      label: row.dataValues.label,
      count: parseInt(row.dataValues.count)
    }));

    res.status(200).json({
      status: true,
      message: 'Lab bar chart data fetched successfully',
      data: chartData
    });

  } catch (error) {
    console.error('Error generating lab bar chart:', error);
    res.status(500).json({
      status: false,
      message: 'Failed to generate lab chart',
      error: error.message
    });
  }
};

// GET /reports/predictive-analytics
exports.getPredictiveAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const hospitalId = req.user.hospitalId;
    const baseCondition = {
      appointmentDate: {
        [Op.gte]: Sequelize.literal(`CURDATE() - INTERVAL ${days} DAY`)
      }
    };

    if (hospitalId) {
      baseCondition.hospitalId = hospitalId;
    }

    // 1. Total Appointments
    const totalAppointments = await Appointment.count({ where: baseCondition });

    // 2. Appointments per day (for line chart)
    const appointmentsByDay = await Appointment.findAll({
      attributes: [
        [Sequelize.fn('DATE', Sequelize.col('appointmentDate')), 'date'],
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      where: baseCondition,
      group: [Sequelize.fn('DATE', Sequelize.col('appointmentDate'))],
      order: [[Sequelize.fn('DATE', Sequelize.col('appointmentDate')), 'ASC']]
    });

    const dailyTrend = appointmentsByDay.map(item => ({
      date: item.getDataValue('date'),
      count: parseInt(item.getDataValue('count'))
    }));

    // 3. Appointments by Status (for pie or bar chart)
    const statusWiseData = await Appointment.findAll({
      attributes: [
        'status',
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      where: baseCondition,
      group: ['status']
    });

    const statusBreakdown = statusWiseData.map(item => ({
      status: item.status,
      count: parseInt(item.getDataValue('count'))
    }));

    // 4. Doctor-wise Load (Top 5)
    const topDoctors = await Appointment.findAll({
      attributes: [
        'doctorId',
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      where: baseCondition,
      group: ['doctorId'],
      order: [[Sequelize.literal('count'), 'DESC']],
      limit: 5
    });

    const doctorLoad = topDoctors.map(item => ({
      doctorId: item.doctorId,
      count: parseInt(item.getDataValue('count'))
    }));

    res.status(200).json({
      status: true,
      message: "Predictive analytics data fetched successfully",
      data: {
        totalAppointments,
        dailyTrend,
        statusBreakdown,
        doctorLoad
      }
    });
  } catch (error) {
    console.error("Error in getPredictiveAnalytics:", error);
    res.status(500).json({
      status: false,
      message: "Error fetching predictive analytics data",
      error: error.message
    });
  }
};
