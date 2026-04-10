const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee.cjs');

// Create
router.post('/', async (req, res) => {
    try {
        const emp = new Employee(req.body);
        await emp.save();
        res.status(201).json(emp);
    } catch (err) { res.status(400).json(err); }
});

// Read All
router.get('/', async (req, res) => {
    const emps = await Employee.find();
    res.json(emps);
});

// Update
router.put('/:id', async (req, res) => {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// Delete
router.delete('/:id', async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted" });
});

module.exports = router;