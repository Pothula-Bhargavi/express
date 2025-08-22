In routes/index.js file, use:
const express = require('express');
const router = express.Router();
const ctrlMain = require('../controllers/main');
/* GET homepage. */
router.get('/',ctrlMain.index);
module.exports=router;