db.orders.aggregate([
    {
        $lookup: {
            from: "customers",
            localField: "customer_id",
            foreignField: "_id",
            as: "customer"
        }
    },
    { $unwind: "$customer" },

    {
        $lookup: {
            from: "stores",
            localField: "store_id",
            foreignField: "_id",
            as: "store"
        }
    },
    { $unwind: "$store" },

    {
        $lookup: {
            from: "employees",
            localField: "delivery.delivery_employee_id",
            foreignField: "_id",
            as: "delivery_employee"
        }
    },
    { $unwind: { path: "$delivery_employee", preserveNullAndEmptyArrays: true } },

    { $unwind: "$details" },

    {
        $lookup: {
            from: "products",
            localField: "details.product_id",
            foreignField: "_id",
            as: "product"
        }
    },
    { $unwind: "$product" },

    {
        $group: {
            _id: "$_id",
            order_date: { $first: "$order_date" },
            order_type: { $first: "$order_type" },
            total_price: { $first: "$total_price" },
            customer: { $first: "$customer" },
            store: { $first: "$store" },
            delivery: { $first: "$delivery" },
            delivery_employee: { $first: "$delivery_employee" },
            products: {
                $push: {
                    name: "$product.name",
                    quantity: "$details.quantity",
                    unit_price: "$details.unit_price"
                }
            }
        }
    },

    {
        $project: {
            _id: 0,
            order_date: 1,
            order_type: 1,
            total_price: 1,
            customer: {
                id: "$customer._id",
                name: { $concat: ["$customer.first_name", " ", "$customer.last_name"] },
                address: "$customer.address",
                phone: "$customer.phone"
            },
            store: "$store.address",
            delivery: {
                date: "$delivery.delivery_date",
                employee: {
                    name: { $concat: ["$delivery_employee.first_name", " ", "$delivery_employee.last_name"] },
                    phone: "$delivery_employee.phone"
                }
            },
            products: 1
        }
    }
]).pretty();
