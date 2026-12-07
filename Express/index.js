import express, { json } from 'express';
import chalk from 'chalk';

const app = express();

//endpoint
//health
app.get("/health",(req, res) => {
    res.json({status: "ok"})
    // res.send(`<h1> everything is ok</h1>`)
});

//mock products database
const products =[
    {id: 1, productName: "A", price: 300, category: 'food'},
    {id: 2, productName: "B", price: 350, category: 'fashion'},
    {id: 3, productName: "B", price: 700, category: 'home'},
    {id: 4, productName: "C", price: 780, category: 'food'}
]

//return all products
app.get ("/all_products", (req, res) =>{
    res.json(products)
})

//get a product with id 
app.get ("/products/:id",(req, res) =>{
    const id =  req.params.id;
    //console.log(id);

    const product = products.find((p) => p.id === Number(id));
    //console.log(product);
    if(!product){
        return res.status(404).json({error: "product not found"})
        }
         res.json(product)
    }

 ) 


//geting products by productName
app.get ("/productByName/:productName",(req, res) =>{
    const productName = req.params.productName;

    const product = products.find((p) => p.productName === productName);

    if(!product){
        return res.status(404).json({error: "products not found"})
    }
    res.json(product)
}) 


//geting products by price
app.get("/productbyPrice/:price", (req, res) =>{
    const price = req.params.price;

    const product = products.find((p) => p.price === Number(price));

    if(!product){
       return res.status(400).json({error: "product not found"});
    }
    res.json(product)

  })
    
//geting products by category
app.get("/productByCategory/:category", (req, res) =>{
    const category = req.params.category;

    const product = products.find((p) => p.category === category)

    if(!product){
        return res.status(404).json({error: "product not found"})
    }
    res.json(product)
})


//filtering products by categories
app.get("/products", (req, res) =>{
    const {category} = req.query;
    const filterByCategory = products.filter((p) => p.category === category);

    if(filterByCategory === 0){
        return res.status(404).json({error: "no products in this category"});

    };
    res.json(filterByCategory);
}); 

//filter products by price
app.get("/productsFilterPrice", (req, res) =>{
    const {price} = req.query;

    const filterByPrice = products.filter((p) => p.price === Number(price));

    if(filterByPrice === 0){
        return res.status(404).json({error: "no product of this price"});
    }
    res.json(filterByPrice);
})


app.listen(3001, () => {
    console.log(chalk.green(`server running on http://localhost:3001`))
});