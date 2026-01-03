const readData = require("../utils/readFile");
const writeDataToDB = require("../utils/writeFile");

const [, , updateCategoryId, newName] = process.argv;

async function updateCategory() {
    try {

        if (updateCategoryId) {

            let categories = await readData("category.json");

            let checkCategory = categories.some((category) => category.id == updateCategoryId);

            if (checkCategory) {

            if (!newName) throw new Error('Yangi name yozish majburiy');

            let findCategoryIndex = categories.findIndex((category) => category.id == updateCategoryId);

            categories[findCategoryIndex] = {id: Number(updateCategoryId), category_name: newName, createdAt: new Date().toLocaleString() };

            await writeDataToDB("category.json", categories);

            console.log("Category muvaffaqiyatli yangilandi !!")

            } else throw new Error('Bunday category mavjud emas')
        }else throw new Error('ID yozish majburiy !!!')
    } catch (err) {
        console.log(err);
    }
}
updateCategory()