const express = require('express');

const router = express.Router({ mergeParams: true });

const performanceRecordsController = require('../controllers/performanceRecordsController');

router.get("/:year", performanceRecordsController.getperformanceRecord);
router.get("/", performanceRecordsController.getAllPerformanceRecords);
router.post("/", performanceRecordsController.addPerformanceRecord);
router.put("/:year", performanceRecordsController.updatePerformanceRecord);
router.delete("/:year", performanceRecordsController.deletePerformanceRecord);


module.exports = router;