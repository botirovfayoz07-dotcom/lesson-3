const readData = require("../utils/readFile");
const writeDataToDB = require("../utils/writeFile");

const [, , updateProductId,  newName, price, newCategoryid] = process.argv;

async function updateProduct() {
    try {

        if (updateProductId) {

            let products = await readData("products.json");

            let checkProduct = products.some((product) => product.id == updateProductId);

            if (checkProduct) {
            
            if(!newCategoryid) throw new Error('Yangi id yozish majburiy')

            if (!newName) throw new Error('Yangi name yozish majburiy');

            if(!price) throw new Error('Price yozish majburiy')

            let findProductIndex = products.findIndex((product) => product.id == updateProductId);

            products[findProductIndex] = {id: Number(updateProductId), products_name: newName, price, newCategoryid, createdAt: new Date().toLocaleString() };

            await writeDataToDB("products.json", products);

            console.log("Product muvaffaqiyatli yangilandi !!")

            } else throw new Error('Bunday product mavjud emas')
        }else throw new Error('ID yozish majburiy !!!')
    } catch (err) {
        console.log(err);
    }
}
updateProduct()