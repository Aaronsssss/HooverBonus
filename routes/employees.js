const express = require('express');
const router = express.Router();
const performanceRecordsRouter = require('./performanceRecords');

const employeesController = require('../controllers/employeesController');

router.use('/:id/PerformanceRecords', performanceRecordsRouter);

router.get("/:id", employeesController.getEmployee);
router.get("/", employeesController.getAllEmployees);
router.post("/", employeesController.addEmployee);
router.put("/:id", employeesController.updateEmployee);
router.delete("/:id", employeesController.deleteEmployee);


module.exports = router;