
const db = require('./config/db_connection');

// ================= USERS =================

// 1. Get all users
async function getAllUsers() {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
}

// 2. Get user by ID
async function getUserById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE user_id = ?", [userId]
    );
    return rows[0] || null;
}

// 3. Get user by Email
async function getUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?", [email]
    );
    return rows[0] || null;
}

// 4. Create user
async function createUser(name, email, password, phone, designation, role) {
    const [result] = await db.execute(
        `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, phone, designation, role]
    );
    return result.insertId;
}

// 5. Update user
async function updateUser(userId, name, phone, designation) {
    const [result] = await db.execute(
        `UPDATE users SET name=?, phone=?, designation=?
        WHERE user_id=?`,
        [name, phone, designation, userId]
    );
    return result.affectedRows;
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    const [result] = await db.execute(
        "UPDATE users SET status=? WHERE user_id=?",
        [status, userId]
    );
    return result.affectedRows;
}

// 7. Delete user
async function deleteUser(userId) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE user_id=?", [userId]
    );
    return result.affectedRows;
}


// ================= COURSES =================

// 8. Get all courses
async function getAllCourses() {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
}

// 9. Get course by ID
async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id=?", [courseId]
    );
    return rows[0] || null;
}

// 10. Create course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );
    return result.insertId;
}

// 11. Update course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `UPDATE courses SET course_name=?, description=?,
        start_date=?, end_date=?, total_planned_hours=?
        WHERE course_id=?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );
    return result.affectedRows;
}

// 12. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status=? WHERE course_id=?",
        [status, courseId]
    );
    return result.affectedRows;
}

// 13. Delete course
async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id=?", [courseId]
    );
    return result.affectedRows;
}

// 14. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status=?", [status]
    );
    return rows;
}


// ================= MODULES =================

// 15. Get all modules
async function getAllModules() {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
}

// 16. Get module by ID
async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE module_id=?", [moduleId]
    );
    return rows[0] || null;
}

// 17. Get modules by course
async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE course_id=?", [courseId]
    );
    return rows;
}

// 18. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );
    return result.insertId;
}

// 19. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        `UPDATE modules SET module_name=?, description=?, planned_hours=?
        WHERE module_id=?`,
        [moduleName, description, plannedHours, moduleId]
    );
    return result.affectedRows;
}

// 20. Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status=? WHERE module_id=?",
        [status, moduleId]
    );
    return result.affectedRows;
}

// 21. Delete module
async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE module_id=?", [moduleId]
    );
    return result.affectedRows;
}



async function testDatabase() {
    try {
        console.log("Testing Database Functions...");

        // USERS
        console.log("\n========== USERS ==========");

        console.log("All Users:", await getAllUsers());
        console.log("User By ID:", await getUserById(1));
        console.log("User By Email:", await getUserByEmail("admin@gmail.com"));

        // COURSES
        console.log("\n========== COURSES ==========");

        console.log("All Courses:", await getAllCourses());
        console.log("Course By ID:", await getCourseById(1));
        console.log("Courses By Status:", await getCoursesByStatus("upcoming"));

        // MODULES
        console.log("\n========== MODULES ==========");

        console.log("All Modules:", await getAllModules());
        console.log("Module By ID:", await getModuleById(1));
        console.log("Modules By Course:", await getModulesByCourse(1));

        console.log("\nAll SELECT functions tested successfully.");

    } catch (error) {
        console.log("Database Error:", error.message);
    } finally {
        await db.end();
    }
}

testDatabase();
