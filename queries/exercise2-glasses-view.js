db.glasses.aggregate([
    { $match: { brand: "Ray-Ban" } },

    {
        $lookup: {
            from: "suppliers",
            localField: "supplier_id",
            foreignField: "_id",
            as: "supplier"
        }
    },

    {
        $lookup: {
            from: "sales",
            localField: "_id",
            foreignField: "details.glass_id",
            as: "sales"
        }
    },
    { $unwind: "$sales" },

    {
        $lookup: {
            from: "customers",
            localField: "sales.customer_id",
            foreignField: "_id",
            as: "customer"
        }
    },

    {
        $group: {
            _id: "$_id",
            brand: { $first: "$brand" },
            frame_type: { $first: "$frame_type" },
            frame_color: { $first: "$frame_color" },
            price: { $first: "$price" },
            supplier_name: { $first: { $arrayElemAt: ["$supplier.name", 0] } },
            customers: { $addToSet: { $arrayElemAt: ["$customer.name", 0] } }
        }
    },

    {
        $project: {
            _id: 0,
            brand: 1,
            frame_type: 1,
            frame_color: 1,
            price: 1,
            supplier_name: 1,
            customers: 1
        }
    }
]).pretty();
