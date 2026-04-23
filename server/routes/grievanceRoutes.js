const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const ctrl = require("../controllers/grievanceController");

// CREATE grievance
router.post("/", auth, ctrl.create);

// GET all grievances
router.get("/", auth, ctrl.getAll);


router.get("/search", auth, ctrl.search);

// GET single grievance by ID
router.get("/:id", auth, ctrl.getOne);

// UPDATE grievance
router.put("/:id", auth, ctrl.update);

// DELETE grievance
router.delete("/:id", auth, ctrl.delete);

module.exports = router;