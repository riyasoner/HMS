const db = require('../../../config/config');
const note = db.note;
// Create Note
exports.createNote = async (req, res) => {
    const createdBy = req.user.id; 
    try {
        const { title, description, type, patientId } = req.body;

        if (!title || !description || !type || !createdBy || !patientId) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        const newNote = await note.create({
            title,
            description,
            type,
            createdBy,
            patientId,
        });

        res.status(201).json({
            message: 'Note created successfully',
            data: newNote,
            status:true
        });
    } catch (error) {
        console.error('Error creating note:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
exports.getDraftNotes = async (req, res) => {
    try {
        const createdBy = req.user.id; 
        const { patientId } = req.query;
        const whereCondition = {
            type: 'draft',
            createdBy,
        };

        if (patientId) {
            whereCondition.patientId = patientId;
        }


        const draftNotes = await note.findAll({
            where:whereCondition,
            order: [['createdAt', 'DESC']],
        });

        res.status(200).json({
            message: 'Draft notes fetched successfully',
            data: draftNotes,
            status:true
        });
    } catch (error) {
        console.error('Error fetching draft notes:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.getNotes = async (req, res) => {
    try {
        const userID = req.user.id;
        const { patientId } = req.query;

        // Base where condition
        const whereCondition = {
            type: 'note',
            createdBy: userID,
        };

        // Add patientId condition if it's provided
        if (patientId) {
            whereCondition.patientId = patientId;
        }

        const draftNotes = await note.findAll({
            where: whereCondition,
            order: [['createdAt', 'DESC']],
        });

        res.status(200).json({
            message: 'Draft notes fetched successfully',
            data: draftNotes,
            status:true
        });
    } catch (error) {
        console.error('Error fetching draft notes:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
exports.deleteNote = async (req, res) => {
    try {
        const userID = req.user.id;
        const { noteId } = req.params;

        const noteToDelete = await note.findOne({
            where: {
                id: noteId,
                createdBy: userID,
                type: 'note'
            }
        });

        if (!noteToDelete) {
            return res.status(404).json({ message: 'Note not found', status: false });
        }

        await noteToDelete.destroy();

        res.status(200).json({
            message: 'Note deleted successfully',
            status: true
        });
    } catch (error) {
        console.error('Error deleting note:', error);
        res.status(500).json({ message: 'Internal Server Error', status: false });
    }
};
exports.updateNote = async (req, res) => {
    try {
        const userID = req.user.id;
        const { noteId } = req.params;

        const noteToUpdate = await note.findOne({
            where: {
                id: noteId,
                createdBy: userID,
                type: 'note'
            }
        });

        if (!noteToUpdate) {
            return res.status(404).json({ message: 'Note not found', status: false });
        }

        await noteToUpdate.update(req.body); // direct update

        res.status(200).json({
            message: 'Note updated successfully',
            data: noteToUpdate,
            status: true
        });
    } catch (error) {
        console.error('Error updating note:', error);
        res.status(500).json({ message: 'Internal Server Error', status: false });
    }
};
