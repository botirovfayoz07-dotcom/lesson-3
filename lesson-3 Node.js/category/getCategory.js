const readData = require("../utils/readFile");

async function getCategories(){
    try{
        const categories = await readData("category.json");
        const products = await readData("products.json");

        const result = categories.map(category =>{
            const productsCount = products.filter(
                product => Number(product.category_id) == category.id
            ).lenght;
            return {
                ...category,
                products_count : productsCount
            };
    });

        console.table(result)
    }catch(err){
        console.log(err);
    }
}

getCategories()