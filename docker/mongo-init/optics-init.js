db = db.getSiblingDB('optics');

db.createCollection("glasses", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                frame_type: {
                    enum: ["floating", "plastic", "metallic"],
                    description: "must be one of the allowed enum values"
                }
            }
        }
    }
});

db.suppliers.insertMany([
    {
        name: "OptiDistributions Ltd.",
        address: {
            street: "Main Street",
            number: 45,
            city: "Barcelona",
            postal_code: "08014",
            country: "Spain"
        },
        phone: "933456789",
        fax: "933456780",
        vat_number: "B12345678"
    }
]);

db.employees.insertMany([
    {name: "Maria Lopez", phone: "612345678", email: "maria@culdampolla.com"},
    {name: "Luis Torres", phone: "698765432", email: "luis@culdampolla.com"}
]);

db.glasses.insertMany([
    {
        brand: "Ray-Ban",
        graduation: {left: 2.3, right: 2.0},
        lens_color: {left: "grey", right: "grey"},
        frame_type: "metallic",
        frame_color: "silver",
        price: 127.0
    }
]);

db.customers.insertMany([
    {
        name: "John Perez",
        address: {street: "Right Street", number: 123, city: "Barcelona", postal_code: "08001"},
        phone: "678921235",
        email: "john@email.com",
        registration_date: new Date("2023-09-23"),
        referred_by: null
    }
]);

db.sales.insertMany([
    {
        customer_id: db.customers.findOne({name: "John Perez"})._id,
        employee_id: db.employees.findOne({name: "Maria Lopez"})._id,
        sale_date: new Date(),
        details: [
            {
                glass_id: db.glasses.findOne({brand: "Ray-Ban"})._id,
                quantity: 1,
                unit_price: 127.0
            }
        ]
    }
]);