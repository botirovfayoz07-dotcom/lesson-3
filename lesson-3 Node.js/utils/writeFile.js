const fs = require("node:fs/promises");
const path = require("path");

async function writeDataToDB(filename, data) {
    await fs.writeFile(path.join(process.cwd(), 'db', filename), JSON.stringify(data, null, 4));
    // console.log("Muvaffaqiyatli qo'shildi");
    return true
};

module.exports = writeDataToDB;