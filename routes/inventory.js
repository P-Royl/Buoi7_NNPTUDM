let express = require("express")
let router = express.Router()

let inventoryController = require("../controllers/inventory")

router.get("/", async function(req,res){

try{

let data = await inventoryController.getAllInventory()

res.send(data)

}catch(err){

res.status(500).send(err.message)

}

})

router.get("/:id", async function(req,res){

try{

let data = await inventoryController.getInventoryById(req.params.id)

res.send(data)

}catch(err){

res.status(500).send(err.message)

}

})

router.post("/add_stock", async function(req,res){

try{

let {product,quantity} = req.body

let data = await inventoryController.add_stock(product,quantity)

res.send(data)

}catch(err){

res.status(500).send(err.message)

}

})

router.post("/remove_stock", async function(req,res){

try{

let {product,quantity} = req.body

let data = await inventoryController.remove_stock(product,quantity)

res.send(data)

}catch(err){

res.status(500).send(err.message)

}

})

router.post("/reservation", async function(req,res){

try{

let {product,quantity} = req.body

let data = await inventoryController.reservation(product,quantity)

res.send(data)

}catch(err){

res.status(500).send(err.message)

}

})

router.post("/sold", async function(req,res){

try{

let {product,quantity} = req.body

let data = await inventoryController.sold(product,quantity)

res.send(data)

}catch(err){

res.status(500).send(err.message)

}

})

module.exports = router