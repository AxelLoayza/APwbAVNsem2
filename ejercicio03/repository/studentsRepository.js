let students = [
    {
        id: 1,
        name: "Juan Pérez",
        grade: 20,
        age: 23,
        email: "juan.perez@ejemplo.com",
        phone: "+51 987654321",
        enrollmentNumber: "2025001",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Bases de Datos", "Redes"],
        gpa: 3.8,
        status: "Activo",
        admissionDate: "2022-03-01"
    }
];

function validateRequiredFields(student) {
    const required = ['name', 'email', 'phone', 'course', 'enrollmentNumber'];
    return required.every(field => student[field] && student[field].toString().trim() !== '');
}

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function create(student) {
    if (!validateRequiredFields(student)) {
        return null;
    }
    
    student.id = students.length + 1;
    student.grade = student.grade || null;
    student.age = student.age || null;
    student.year = student.year || null;
    student.subjects = student.subjects || [];
    student.gpa = student.gpa || null;
    student.status = student.status || "Activo";
    student.admissionDate = student.admissionDate || new Date().toISOString().split('T')[0];
    
    students.push(student);
    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        delete updateData.id;
        
        if (updateData.subjects) {
            students[index].subjects = updateData.subjects;
            delete updateData.subjects;
        }
        
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

module.exports = { getAll, getById, create, update, remove };