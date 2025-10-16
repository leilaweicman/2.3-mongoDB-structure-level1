db = db.getSiblingDB('pizzeria');

db.customers.insertMany([
    {
        first_name: "John",
        last_name: "Smith",
        address: {
            street: "Right Street",
            number: "42B",
            postal_code: "08015",
            city: "Barcelona",
            province: "Barcelona"
        },
        phone: "62819321"
    }
]);

db.stores.insertMany([
    {
        address: {
            street: "Food Street",
            postal_code: "08020",
            city: "Barcelona",
            province: "Barcelona"
        }
    }
]);

db.employees.insertMany([
    {
        first_name: "Laura",
        last_name: "Torres",
        tax_id: "12345678A",
        phone: "611223344",
        employee_role: "cook",
        store_id: db.stores.findOne()._id
    },
    {
        first_name: "Carlos",
        last_name: "Ramos",
        tax_id: "98765432B",
        phone: "699887766",
        employee_role: "delivery",
        store_id: db.stores.findOne()._id
    }
]);

db.categories.insertMany([
    { name: "BBQ" },
    { name: "Vegetarian" }
]);

db.products.insertMany([
    {
        name: "Pizza BBQ",
        description: "BBQ pizza with chicken and bacon",
        image: "pizza_bbq.jpg",
        price: 12.0,
        type: "pizza",
        category_id: db.categories.findOne({ name: "BBQ" })._id
    },
    {
        name: "Cheese Burger",
        description: "Classic burger with cheese",
        image: "cheese_burger.jpg",
        price: 6.0,
        type: "burger"
    },
    {
        name: "Coke",
        description: "Refreshing drink",
        image: "coke.jpg",
        price: 2.5,
        type: "drink"
    }
]);

db.orders.insertMany([
    {
        customer_id: db.customers.findOne({ first_name: "John" })._id,
        store_id: db.stores.findOne()._id,
        order_date: new Date(),
        order_type: "delivery",
        total_price: 61.0,
        note: "We don't have elevator!",
        delivery: {
            delivery_date: new Date(),
            delivery_employee_id: db.employees.findOne({ employee_role: "delivery" })._id
        },
        details: [
            {
                product_id: db.products.findOne({ name: "Pizza BBQ" })._id,
                quantity: 2,
                unit_price: 12.0
            },
            {
                product_id: db.products.findOne({ name: "Cheese Burger" })._id,
                quantity: 2,
                unit_price: 6.0
            },
            {
                product_id: db.products.findOne({ name: "Coke" })._id,
                quantity: 2,
                unit_price: 2.5
            }
        ]
    }
]);