var express = require('express');
var router = express.Router();
let slugify = require('slugify');

let productModel = require('../schemas/products');
let inventoryModel = require('../models/inventory'); // thêm dòng này

// ================= GET ALL PRODUCTS =================
router.get('/', async function (req, res) {

    let queries = req.query;

    let titleQ = queries.title ? queries.title.toLowerCase() : '';
    let max = queries.max ? queries.max : 10000;
    let min = queries.min ? queries.min : 0;

    let data = await productModel.find({
        isDeleted: false,
        title: new RegExp(titleQ, 'i'),
        price: {
            $gte: min,
            $lte: max
        }
    }).populate({
        path: 'category',
        select: 'name'
    });

    res.send(data);
});

// ================= GET PRODUCT BY ID =================
router.get('/:id', async function (req, res) {

    try {

        let id = req.params.id;

        let result = await productModel.find({
            isDeleted: false,
            _id: id
        });

        if (result.length) {
            res.send(result[0])
        } else {
            res.status(404).send({
                message: "ID NOT FOUND"
            })
        }

    } catch (error) {

        res.status(404).send({
            message: error.message
        })

    }

});

// ================= CREATE PRODUCT =================
router.post('/', async function (req, res) {

    try {

        let newProduct = new productModel({

            title: req.body.title,

            slug: slugify(req.body.title, {
                replacement: '-',
                lower: true,
                strict: true
            }),

            price: req.body.price,
            description: req.body.description,
            category: req.body.category,
            images: req.body.images

        })

        await newProduct.save()

        // ===== TẠO INVENTORY TỰ ĐỘNG =====
        let newInventory = new inventoryModel({
            product: newProduct._id
        })

        await newInventory.save()

        res.send({
            product: newProduct,
            inventory: newInventory
        })

    } catch (error) {

        res.status(500).send({
            message: error.message
        })

    }

});

// ================= UPDATE PRODUCT =================
router.put('/:id', async function (req, res) {

    try {

        let id = req.params.id;

        let result = await productModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        )

        res.send(result)

    } catch (error) {

        res.status(404).send({
            message: error.message
        })

    }

});

// ================= DELETE PRODUCT =================
router.delete('/:id', async function (req, res) {

    try {

        let id = req.params.id;

        let result = await productModel.findOne({
            isDeleted: false,
            _id: id
        });

        if (result) {

            result.isDeleted = true

            await result.save()

            res.send(result)

        } else {

            res.status(404).send({
                message: "ID NOT FOUND"
            })

        }

    } catch (error) {

        res.status(404).send({
            message: error.message
        })

    }

});

module.exports = router;