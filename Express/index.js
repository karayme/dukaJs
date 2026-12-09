import express, { json } from 'express';
import chalk from 'chalk';

const app = express();

//endpoint
//health
app.get("/health",(req, res) => {
    res.json({status: "ok"})
    // res.send(`<h1> everything is ok</h1>`)
});

app.use(express.json()); //inbuilt method that helps express to use date that recieved from the front end

//mock products database
const products =[
    {id: 1, productName: "A", price: 300, category: 'food'},
    {id: 2, productName: "B", price: 350, category: 'fashion'},
    {id: 3, productName: "C", price: 700, category: 'home'},
    {id: 4, productName: "D", price: 780, category: 'food'}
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

//creating a post endpoint
//adding a new product
                                                                                                                                                                                            
 app.post("/add_product", (req, res) =>{
    const {productName, price, category} = req.body;


    if(!productName || !price || !category){
        return res.status(404).json("All fields are required")
    }


    const NewProduct ={
        id: products.length +1,
        productName,
        price,
        category
    }

    products.push(NewProduct)

    res.status(201).json(products)

    console.log(products)
}) 
  

app.post("/addProduct", (req, res) =>{
    const {productName, price, category} = req.body;

    if(!productName || !price || !category){
        return res.status(404).json("all fields are required");
    };

    const newProduct ={
        id: products.length +1,
        productName,
        price,
        category
    }

    products.push(newProduct);

    res.status(201).json(products)

}) 


//updating a product in the database
//updating all fields 
app.put("/products/:id", (req, res) =>{
    const {id} = req.params;
    const product = products.find((p) => p.id === Number(id));
    const { productName, price, category } = req.body;
    product.productName = productName;
    product.price = price;
    product.category = category;


    res.json(products);
   // console.log(products);
}) 
 
// updating all fields one by one using there id
//updating productName 
app.patch("/products/:id", (req, res) =>{
    const {id} = req.params;
    const product = products.find((p) => p.id === Number(id));
    const { productName } = req.body;
    product.productName = productName;

    res.json(products);
}) 

//updating price 
app.put("/products/:id", (req, res) =>{
    const {id} = req.params;
    const product = products.find((p) => p.id === Number(id))
   const { price } = req.body;
    product.price = price;

    res.json(products)
})

//updating category
app.patch("/products/:id", (req, res) => {
    const {id} = req.params;
    const product = products.find((p) => p.id === Number(id));
    if(!product){
        return res.status(404).json("no product found")
    }
    const {category} = req.body;

    product.category = category;

    res.json(products)
})













app.listen(3001, () => {
    console.log(chalk.green(`server running on http://localhost:3001`))
});