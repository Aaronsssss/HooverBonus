exports.getEmployee = async (req, res, next) => {
    try {
        //TODO: DB Request instead of hard coded
        let employee = {
            id: req.params.id,
            firstname: "Max",
            lastname: "Mustermann",
            dob: "1982-11-15",
            hireDate: "2018-01-01",
            supervisor: "Michael Moore",
            department: "Sales",
        };
        res.json(employee);
    } catch (err) {
        next(err); // centralized error handler middleware
    }
};

exports.getAllEmployees = async (req, res, next) => {

    //TODO: DB Request instead of hard coded
    let employee1 = {
        id: req.params.id,
        firstname: "Max",
        lastname: "Mustermann",
        dob: "1982-11-15",
        hireDate: "2018-01-01",
        supervisor: "Michael Moore",
        department: "Sales",
    };
    let employee2 = {
        id: req.params.id,
        firstname: "Erika",
        lastname: "Mustermann",
        dob: "1990-01-01",
        hireDate: "2019-01-01",
        supervisor: "Michael Moore",
        department: "Sales",
    };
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