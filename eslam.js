const mongoose = require("mongoose");

// 1. تعريف شكل البيانات (Schema) والـ Collection (Model)
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  grade: String,
});

const Student = mongoose.model("Student", studentSchema);

async function main() {
  try {
    // الاتصال بقاعدة البيانات (MongoDB المحلي)
    await mongoose.connect("mongodb://127.0.0.1:27017/schoolDB");
    console.log("Connected to MongoDB!");

    // 1) CREATE - إضافة عنصر جديد
    const createdStudent = await Student.create({
      name: "Ahmed",
      age: 21,
      grade: "A",
    });
    console.log("Created:", createdStudent);

    // 2) READ - قراءة البيانات
    const allStudents = await Student.find();
    console.log("All Students:", allStudents);

    // 3) UPDATE - تعديل البيانات
    const updatedStudent = await Student.findByIdAndUpdate(
      createdStudent._id,
      { grade: "A+" },
      { new: true } // يرجّع النسخة الجديدة بعد التعديل
    );
    console.log("Updated:", updatedStudent);

    // 4) DELETE - حذف العنصر
    const deletedStudent = await Student.findByIdAndDelete(createdStudent._id);
    console.log("Deleted:", deletedStudent);
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    // قفل الاتصال بعد ما نخلص
    await mongoose.disconnect();
    console.log("Disconnected.");
  }
}

main();