const db = require('../../../config/config');
const Attendance = db.attendance;
const { Op, fn, col, literal } = require("sequelize");
const Staff = db.staff;
// 1. Mark Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { staffId, date, status, inTime, outTime, remarks } = req.body;
    const hospitalId = req.user.hospitalId;

    // Check required fields
    if (!staffId || !date || !status || !hospitalId) {
      return res.status(400).json({ status: false, message: 'Missing required fields.' });
    }

    // ✅ Check if staff exists in the same hospital
    const staff = await Staff.findOne({ where: { id: staffId, hospitalId } });
    if (!staff) {
      return res.status(404).json({ status: false, message: 'Staff not found in this hospital.' });
    }

    // Prevent duplicate
    const alreadyMarked = await Attendance.findOne({ where: { staffId, date } });
    if (alreadyMarked) {
      return res.status(400).json({ status: false, message: 'Attendance already marked for this date.' });
    }

    // Create attendance
    const newAttendance = await Attendance.create({
      staffId,
      date,
      status,
      inTime,
      outTime,
      remarks,
      hospitalId
    });

    return res.status(201).json({ status: true, message: 'Attendance marked.', data: newAttendance });

  } catch (error) {
    console.error('Mark Attendance Error:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};

// 2. Update Attendance
exports.updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updated = await Attendance.update(updates, { where: { id } });

    if (updated[0] === 0) {
      return res.status(404).json({ status: false, message: 'Attendance not found or nothing changed.' });
    }

    return res.status(200).json({ status: true, message: 'Attendance updated.' });
  } catch (error) {
    console.error('Update Attendance Error:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};

// 3. Get Attendance (Daily or Monthly)
exports.getAttendance = async (req, res) => {
  try {
    const { month, year, page = 1, limit = 10, status: searchStatus } = req.query;
    const hospitalId = req.user.hospitalId;

    const selectedMonth = month || (new Date().getMonth() + 1).toString();
    const selectedYear = year || new Date().getFullYear().toString();

    const lastDay = new Date(parseInt(selectedYear), parseInt(selectedMonth), 0).getDate();
    const startDate = `${selectedYear}-${selectedMonth.padStart(2, '0')}-01`;
    const endDate = `${selectedYear}-${selectedMonth.padStart(2, '0')}-${lastDay}`;
    const today = new Date().toISOString().split("T")[0];

    const attendanceData = await Attendance.findAll({
      where: {
        hospitalId,
        date: {
          [Op.between]: [startDate, endDate],
        },
      },
      attributes: [
        'staffId',
        [fn('COUNT', col('attendance.status')), 'totalDays'],
        [fn('SUM', literal("attendance.status = 'Present'")), 'presentDays'],
        [fn('MAX', col('attendance.date')), 'latestDate'],
      ],
      group: ['attendance.staffId'],
      include: [
        {
          model: Staff,
          as: 'staff',
          attributes: ['fullName', 'designation', 'status'],
        },
      ],
    });

    // Get today's status per staff
    let fullResult = await Promise.all(
      attendanceData.map(async (record) => {
        const todayRecord = await Attendance.findOne({
          where: {
            staffId: record.staffId,
            date: today,
          },
          attributes: ['id', 'status'], // include id here
        });

        const currentStatus = todayRecord?.status || 'Attendance Not Added';

        return {
          id: todayRecord?.id || null, // ✅ This is the ID of today's attendance record
          staffId: record.staffId,
          name: record.staff?.fullName || 'N/A',
          designation: record.staff?.designation || 'N/A',
          employmentStatus: record.staff?.status || 'N/A',
          attendance: `${record.dataValues.presentDays}/30`,
          status: currentStatus,
        };
      })
    );

    // 🔍 Filter by status if provided
    if (searchStatus) {
      fullResult = fullResult.filter((item) =>
        item.status.toLowerCase().includes(searchStatus.toLowerCase())
      );
    }

    // 📄 Pagination
    const pageInt = parseInt(page);
    const limitInt = parseInt(limit);
    const offset = (pageInt - 1) * limitInt;
    const paginatedResult = fullResult.slice(offset, offset + limitInt);

    return res.status(200).json({
      status: true,
      data: paginatedResult,
      totalRecords: fullResult.length,
      currentPage: pageInt,
      totalPages: Math.ceil(fullResult.length / limitInt),
    });

  } catch (error) {
    console.error('Attendance Summary Error:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};
// 4. Delete Attendance
exports.deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Attendance.destroy({ where: { id } });

    if (deleted === 0) {
      return res.status(404).json({ status: false, message: 'Attendance not found.' });
    }

    return res.status(200).json({ status: true, message: 'Attendance deleted.' });
  } catch (error) {
    console.error('Delete Attendance Error:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};

exports.getAttendanceById = async (req, res) => {
  try {
    const { id } = req.params;
    const hospitalId = req.user.hospitalId;

    if (!id) {
      return res.status(400).json({ status: false, message: "Attendance ID is required" });
    }

    const record = await Attendance.findOne({
      where: {
        id,
        hospitalId
      },
      include: [
        {
          model: Staff,
          as: 'staff',
        }
      ]
    });

    if (!record) {
      return res.status(404).json({ status: false, message: "Attendance record not found" });
    }

    return res.status(200).json({ status: true, data: record });

  } catch (error) {
    console.error('Get Attendance By ID Error:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};
