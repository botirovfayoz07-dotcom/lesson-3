const readData = require("../utils/readFile");
const writeDataToDB = require("../utils/writeFile");

const [, , deleteCategoryId] = process.argv;

async function deleteCategory() {
    try {

        if (deleteCategoryId) {
        let categories = await readData("category.json");

        let checkCategory = categories.some((category) => category.id == deleteCategoryId);

        if (checkCategory) {

        categories = categories.filter((category) => category.id != deleteCategoryId);

        await writeDataToDB("category.json", categories);
        
        console.log("Muvaffaqiyatli o'chirildi")
        } else throw new Error('Bunday category mavjud emas')

    }else throw new Error("ID yozish majburiy !!!");
    } catch (err) {
        console.log(err);
    }
}
deleteCategory();