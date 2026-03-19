let Inventory = require("../models/inventory")

exports.getAllInventory = async function(){

return await Inventory
.find()
.populate("product")

}

exports.getInventoryById = async function(id){

return await Inventory
.findById(id)
.populate("product")

}

exports.add_stock = async function(product,quantity){

let inv = await Inventory.findOne({product})

if(!inv){
throw new Error("inventory not found")
}

inv.stock += quantity

await inv.save()

return inv

}

exports.remove_stock = async function(product,quantity){

let inv = await Inventory.findOne({product})

if(!inv){
throw new Error("inventory not found")
}

if(inv.stock < quantity){
throw new Error("not enough stock")
}

inv.stock -= quantity

await inv.save()

return inv

}

exports.reservation = async function(product,quantity){

let inv = await Inventory.findOne({product})

if(!inv){
throw new Error("inventory not found")
}

if(inv.stock < quantity){
throw new Error("not enough stock")
}

inv.stock -= quantity
inv.reserved += quantity

await inv.save()

return inv

}

exports.sold = async function(product,quantity){

let inv = await Inventory.findOne({product})

if(!inv){
throw new Error("inventory not found")
}

if(inv.reserved < quantity){
throw new Error("not enough reserved")
}

inv.reserved -= quantity
inv.soldCount += quantity

await inv.save()

return inv

}