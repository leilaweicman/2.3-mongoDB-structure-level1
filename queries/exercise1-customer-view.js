db.customers.aggregate([
    { $match: { name: "John Perez" } },

    {
        $lookup: {
            from: "sales",
            localField: "_id",
            foreignField: "customer_id",
            as: "sales"
        }
    },
    { $unwind: "$sales" },
    { $unwind: "$sales.details" },

    {
        $lookup: {
            from: "glasses",
            localField: "sales.details.glass_id",
            foreignField: "_id",
            as: "glass"
        }
    },

    {
        $group: {
            _id: "$_id",
            name: { $first: "$name" },
            email: { $first: "$email" },
            phone: { $first: "$phone" },
            registration_date: { $first: "$registration_date" },
            purchases: {
                $push: {
                    purchase_date: "$sales.sale_date",
                    glasses: {
                        brand: { $arrayElemAt: ["$glass.brand", 0] },
                        graduation_left: { $arrayElemAt: ["$glass.graduation.left", 0] },
                        graduation_right: { $arrayElemAt: ["$glass.graduation.right", 0] },
                        frame_type: { $arrayElemAt: ["$glass.frame_type", 0] },
                        frame_color: { $arrayElemAt: ["$glass.frame_color", 0] },
                        price: "$sales.details.unit_price"
                    }
                }
            }
        }
    },

    {
        $project: {
            _id: 0,
            name: 1,
            email: 1,
            phone: 1,
            registration_date: 1,
            purchases: 1
        }
    }
]).pretty();
