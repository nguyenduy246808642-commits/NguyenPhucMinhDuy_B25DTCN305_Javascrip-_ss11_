let students = [];
let choice = 0;

do {
    choice = +prompt(`
       1. Create Student
       2. Read All Students
       3. Filter Scholarship Candidates
       4. Update Student Profile
       5. Delete Record
       6. Compliance Verification
       7. Academic Statistics
       8. Data Normalization
       0. Exit
       ===========================
       Enter your choice:
    `);

    switch (choice) {

        case 1: {
            let id = prompt("Enter student ID:");
            let name = prompt("Enter student name:");
            let age = prompt("Enter age:");
            let gpa = prompt("Enter GPA (0.0 - 10.0):");
            let status = prompt("Enter status (active / inactive):");

            if (!id || !name || !age || !gpa || !status) {
                alert("Invalid input!");
                break;
            }

            let newStudent = {
                id: id,
                name: name.trim(),
                age: Number(age),
                gpa: Number(gpa),
                status: status.toLowerCase()
            };

            students.push(newStudent);
            alert("Student created!");
            break;
        }

        case 2: {
            console.log("===== STUDENT LIST =====");
            students.forEach(function (s, i) {
                console.log( (i + 1) +". ID: " + s.id +" | Name: " + s.name +" | Age: " + s.age +" | GPA: " + s.gpa +" | Status: " + s.status);
                });
            break;
        }


        case 3: {
            let list = students.filter(function (stu) {
                return stu.gpa > 8;
            });
            console.log(list);
            break;
        }

        case 4: {
            let idUpdate = prompt("Enter ID to update:");

            let found = students.find(function (stu) {
                return stu.id === idUpdate;
            });

            if (!found) {
                alert("Not found!");
            } else {
                let newName = prompt("Enter new name:", found.name);
                let newGpa = prompt("Enter new GPA:", found.gpa);

                if (newName) found.name = newName;
                if (newGpa) found.gpa = Number(newGpa);

                alert("Updated!");
            }
            break;
        }

        case 5: {
            let idDelete = prompt("Enter ID to delete:");

            let index = students.findIndex(function (stu) {
                return stu.id === idDelete;
            });

            if(index === -1) {
                alert("Not found!");
            }else{
                students.splice(index, 1);
                alert("Deleted!");
            }
            break;
        }

        case 6:{
            let under18 = students.some(function (stu) {
                return stu.age < 18;
            });

            let allActive = students.every(function (stu) {
                return stu.status === "active";
            });
            console.log("Any student under 18? ->", under18);
            console.log("All students active?  ->", allActive);

            break;
        }

    
        case 7: {
            if (students.length === 0) {
                alert("No students!");
                break;
            }

            let total = students.reduce(function (sum, stu) {
                return sum + stu.gpa;
            }, );

            let avg = total / students.length;

            console.log("Average GPA =", avg.toFixed(2));

            break;
        }


        case 8: {
            let upperList = students.map(function (stu) {
                return {
                    id: stu.id,
                    name: stu.name.toUpperCase(),
                    age: stu.age,
                    gpa: stu.gpa,
                    status: stu.status
                };
            });

            console.log("===== UPPERCASE LIST =====");
            console.log(upperList);

            break;
        }

        case 0:
            alert("Cam on ban");
            break;

        default:
            alert("Invalid choice!");
            break;
    }

} while (choice !== 0);