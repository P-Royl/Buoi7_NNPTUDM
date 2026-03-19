let Product = require("../schemas/products")
let Inventory = require("../models/inventory")

exports.createProduct = async function(req,res){

try{

let product = new Product(req.body)

await product.save()

// tạo inventory tương ứng
let inventory = new Inventory({
product: product._id
})

await inventory.save()

res.send(product)

}catch(err){

res.status(500).send(err.message)

}

}