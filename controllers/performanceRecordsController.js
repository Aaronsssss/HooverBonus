exports.getperformanceRecord = async (req, res, next) => {
    try {
        //TODO: DB Request instead of hard coded
        let performanceRecord = {
            employeeId: 12,
            year: req.params.year,
            leadership: {
                supervisor: 4,
                peer: 4
            },
            openness: {
                supervisor: 4,
                peer: 3
            },
            behaviour: {
                supervisor: 4,
                peer: 4
            },
            attitude: {
                supervisor: 4,
                peer: 4
            },
            communication: {
                supervisor: 5,
                peer: 5
            },
            integrity: {
                supervisor: 4,
                peer: 4
            },
        };
        res.json(performanceRecord);
    } catch (err) {
        next(err); // centralized error handler middleware
    }
};

exports.getAllPerformanceRecords = async (req, res, next) => {

    //TODO: DB Request instead of hard coded
    let performanceRecord1 = {
        employeeId: 12,
        year: 2024,
        leadership: {
            supervisor: 4,
            peer: 4
        },
        openness: {
            supervisor: 4,
            peer: 3
        },
        behaviour: {
            supervisor: 4,
            peer: 4
        },
        attitude: {
            supervisor: 4,
            peer: 4
        },
        communication: {
            supervisor: 5,
            peer: 5
        },
        integrity: {
            supervisor: 4,
            peer: 4
        },
    };
    let performanceRecord2 = {
        employeeId: 12,
        year: 2025,
        leadership: {
            supervisor: 4,
            peer: 4
        },
        openness: {
            supervisor: 4,
            peer: 3
        },
        behaviour: {
            supervisor: 4,
            peer: 4
        },
        attitude: {
            supervisor: 4,
            peer: 4
        },
        communication: {
            supervisor: 5,
            peer: 5
        },
        integrity: {
            supervisor: 4,
            peer: 4
        },
    };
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