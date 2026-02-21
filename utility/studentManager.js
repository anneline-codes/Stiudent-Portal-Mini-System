const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../students.json');

function getStudents(callback) {
    fs.readFile(filePath, 'utf8', function(err,data) {
        if(err) {
            return callback(err);
        }
        callback(null,JSON.parse(data));

    });
}
function addStudent(name, age ,callback) {
    getStudents(function(err, students) {
        if(err) return callback(err);

        const newStudent= {name: name, age: age };
        students.push(newStudent);

        fs.writeFile(filePath, JSON.stringify(students, null, 2), function(err) {
            if (err) return callback(err);

        });
            });
        }
module.exports = {
    getStudents,
    addStudent
};