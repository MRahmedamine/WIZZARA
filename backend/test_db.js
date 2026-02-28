const mongoose = require('mongoose');
require('dotenv').config();
const EmployePermanent = require('./models/EmployePermanent');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
    const count = await EmployePermanent.countDocuments();
    console.log(`There are ${count} permanent employees in the database.`);
    process.exit(0);
});
