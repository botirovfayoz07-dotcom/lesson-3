const readData = require("../utils/readFile");

async function getProducts(){
    try{
        let products = await readData("products.json");

        console.table(products)
    }catch(err){
        console.log(err);
    }
}

getProducts()