const readData = require("../utils/readFile");
const writeDataToDB = require("../utils/writeFile");

const [, , newCategory] = process.argv;

async function addCategory(){
    try{

        if(!newCategory) throw new Error("Category name is required !")

            let categories = await readData("category.json")

            let newCategoryData = {
                id: categories.length ? categories.at(-1).id + 1: 1,
                category_name: newCategory,
                createdAt: new Date().toLocaleString()
            };

            categories.push(newCategoryData);

            await writeDataToDB("category.json", categories);

            console.log("Muvaffaqiyatli qo'shildi");

    }catch(err){
        console.log(err);
    }
}

addCategory();