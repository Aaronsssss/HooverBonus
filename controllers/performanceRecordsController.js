exports.getperformanceRecord = async (req, res, next) => {
    try {
        //TODO: DB Request instead of hard coded
        let performanceRecord = {
            year: req.params.year,
            id: 1
        };
        res.json(performanceRecord);
    } catch (err) {
        next(err); // centralized error handler middleware
    }
};

exports.getAllPerformanceRecords = async (req, res, next) => {

    //TODO: DB Request instead of hard coded
    let performanceRecord1 = {
        year: 2020,
        rating: "9.5"
    };
    let performanceRecord2 = {
        year: 2021,
        rating: "8"
    }
    res.json([performanceRecord1, performanceRecord2]);

};

exports.addPerformanceRecord = async (req, res, next) => {
    try {
        //TODO DB Request to add Employee
        res.json({
            message: "Performance Record added"
        });
    } catch (err) {
        next(err);
    }
}

exports.updatePerformanceRecord = async (req, res, next) => {
    res.json({
        message: "Performance Record updated"
    })
}

exports.deletePerformanceRecord = async (req, res, next) => {
    res.json({
        message: "Performance Record deleted"
    })
}