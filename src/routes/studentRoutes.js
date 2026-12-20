const router = require('express').Router();
const asyncHandler = require('../utils/asyncHandler');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { createStudentSchema, updateStudentSchema, idParamSchema } = require('../validators/schemas');
const c = require('../controllers/studentController');

router.use(auth); // every student route is protected

router.post('/', validate(createStudentSchema), asyncHandler(c.createStudent));
router.get('/', asyncHandler(c.getStudents));
router.get('/:id', validate(idParamSchema, 'params'), asyncHandler(c.getStudentById));
router.put('/:id', validate(idParamSchema, 'params'), validate(updateStudentSchema), asyncHandler(c.updateStudent));
router.delete('/:id', validate(idParamSchema, 'params'), asyncHandler(c.deleteStudent));

module.exports = router;
