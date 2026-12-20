const prisma = require('../config/prisma');
const AppError = require('../utils/AppError');

exports.createStudent = async (req, res) => {
  const student = await prisma.student.create({ data: { ...req.body, createdById: req.user.id } });
  res.status(201).json({ success: true, message: 'Student created', data: student });
};

exports.getStudents = async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
  const search = (req.query.search || '').trim();

  const where = search
    ? {
        OR: [
          { firstName: { contains: search, mode: 'insensitive' } },
          { lastName: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
          { rollNumber: { contains: search, mode: 'insensitive' } },
          { course: { contains: search, mode: 'insensitive' } },
        ],
      }
    : {};

  const [total, students] = await Promise.all([
    prisma.student.count({ where }),
    prisma.student.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' } }),
  ]);
  res.json({ success: true, page, limit, total, totalPages: Math.ceil(total / limit), data: students });
};

exports.getStudentById = async (req, res) => {
  const student = await prisma.student.findUnique({ where: { id: req.params.id } });
  if (!student) throw new AppError('Student not found', 404);
  res.json({ success: true, data: student });
};

exports.updateStudent = async (req, res) => {
  const student = await prisma.student.update({ where: { id: req.params.id }, data: req.body });
  res.json({ success: true, message: 'Student updated', data: student });
};

exports.deleteStudent = async (req, res) => {
  await prisma.student.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Student deleted' });
};
