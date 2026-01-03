const readData = require("../utils/readFile");
const writeDataToDB = require("../utils/writeFile");

const [, , newProduct, price, category_Id] = process.argv;

async function addProducts(){
    try{

        if(!newProduct) throw new Error("Products name is required !");
        if(!category_Id) throw new Error("category_Id is required !");
        if(!price) throw new Error('Price is required !');

        let categories = await readData("category.json");
        let checkCategory = categories.some((c)=> c.id == category_Id);

        if(!checkCategory) throw new Error('Invalid category id');

        let products = await readData("products.json")
        let checkProductCount = products.find(p => p.products_name == newProduct && p.category_id == category_Id);

        if(checkProductCount){
                checkProductCount.count +=1;
        } else {
            let newProductData = {
                id: products.length ? products.at(-1).id + 1: 1,
                products_name: newProduct,
                price: price,
                category_id: category_Id,
                count : 1,
                createdAt: new Date().toLocaleString()
            };
             products.push(newProductData);
        }
            await writeDataToDB("products.json", products);

            console.log("Muvaffaqiaytli qo'shildi");

    }catch(err){
        console.log(err);
    }
}

addProducts();