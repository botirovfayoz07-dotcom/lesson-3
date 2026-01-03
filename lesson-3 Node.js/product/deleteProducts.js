const readData = require("../utils/readFile");
const writeDataToDB = require("../utils/writeFile");

const [, , deleteProductId] = process.argv;

async function deleteProduct() {
    try {

        if (deleteProductId) {
        let products = await readData("products.json");

        let checkProduct = products.some((product) => product.id == deleteProductId);

        if (checkProduct) {

        products = products.filter((product) => product.id != deleteProductId);

        await writeDataToDB("products.json", products);
        
        console.log("Muvaffaqiyatli o'chirildi")
        } else throw new Error('Bunday product mavjud emas')

    }else throw new Error("ID yozish majburiy !!!");
    } catch (err) {
        console.log(err);
    }
}
deleteProduct();