exports.getEmployee = async (req, res, next) => {
    try {
        //TODO: DB Request instead of hard coded
        let employee = {
            name: "Max Mustermann",
            id: req.params.id
        };
        res.json(employee);
    } catch (err) {
        next(err); // centralized error handler middleware
    }
};

exports.getAllEmployees = async (req, res, next) => {

    //TODO: DB Request instead of hard coded
    let employee1 = {
        name: "Max Mustermann",
        id: 1
    };
    let employee2 = {
        name: "Erika Musterfrau",
        id: 2
    }
    res.json([employee1, employee2]);

};

exports.addEmployee = async (req, res, next) => {
    try {
        //TODO DB Request to add Employee
        res.json({
            message: "Employee added"
        });
    } catch (err) {
        next(err);
    }
}

exports.updateEmployee = async (req, res, next) => {
    res.json({
        message: "Employee updated"
    })
}

exports.deleteEmployee = async (req, res, next) => {
    res.json({
        message: "Employee deleted"
    })
}