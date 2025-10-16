# 🍃 S2.03 – MongoDB Structure (Level 1 & Level 2)

## 📄 Description – Exercise Statement

This project contains the solution for **MongoDB Structure – Levels 1 & 2**, focusing on the **modeling and querying of two NoSQL databases**:

1. 🕶️ *Optical Store* (Level 1)
2. 🍕 *Pizzeria* (Level 2)

Both databases are modeled, initialized, and queried using **MongoDB + Docker**, with aggregation pipelines simulating real-world interfaces.

---

## 🕶️ Level 1 – Optics Store Database

Design a MongoDB database for an **optical shop** that sells glasses and manages customers, employees, suppliers, and sales.

---

### 🧩 Main Requirements

Store information about:

- **Suppliers**:
  - name, address (street, number, city, postal code, country)
  - phone, fax, VAT number
  - One supplier can provide multiple glasses models.

- **Glasses**:
  - brand, graduation (left/right), lens color (left/right)
  - frame type *(floating, plastic, metallic)*
  - frame color, price, supplier reference

- **Customers**:
  - name, address, phone, email, registration date
  - optionally referred by another customer

- **Employees**:
  - name, phone, email

- **Sales**:
  - customer, employee, date/time of sale
  - embedded array `details[]` with glasses, quantities, and unit prices

---

### 🧠 Structure & Relationships

- `suppliers` → (1:N) → `glasses`
- `customers` → (1:N) → `sales`
- `employees` → (1:N) → `sales`
- `glasses` → (N:1) → `suppliers`
- `sales.details[]` → references → `glasses`

📘 The many-to-many relationship between **sales** and **glasses** is handled by the embedded array `details[]`.

---

#### 🧩 Exercise 1 – *Customer View*

From the customer's point of view:  
Retrieve all relevant information about a specific customer, their personal details, and the details of their purchases.

##### Query file:
`queries/exercise1-customer-view-structured.js`

##### Output example:

```json
{
  "name": "John Perez",
  "email": "john@email.com",
  "phone": "678921235",
  "registration_date": "2023-09-23T00:00:00Z",
  "purchases": [
    {
      "purchase_date": "2024-10-14T17:00:00Z",
      "glasses": {
        "brand": "Ray-Ban",
        "graduation_left": 2.3,
        "graduation_right": 2.0,
        "frame_type": "metallic",
        "frame_color": "silver",
        "price": 127.0
      }
    }
  ]
}
```

---

#### 🧩 Exercise 2 – *Glasses View*

From the glasses’ perspective:
Retrieve all the glasses’ details, their supplier, and the customers who purchased them.

#### 📜 Query File

`queries/exercise2-glasses-view-structured.js`

---

##### Output example:

```json
{
  "brand": "Ray-Ban",
  "frame_type": "metallic",
  "frame_color": "silver",
  "price": 127.0,
  "supplier_name": "OptiDistributions Ltd.",
  "customers": ["John Perez"]
}
```

---

## 🍕 Level 2 – Pizzeria Database

Design a MongoDB database for an **online food ordering system** that manages deliveries, products, stores, and employees.

---

### 🧩 Main Requirements

- **Customers**
  - name, surname, address, postal code, city, province, phone.

- **Orders**
  - linked to one customer and one store.
  - contain multiple products (quantity + price).
  - can be *delivery* or *pickup*.
  - include an optional note and assigned delivery employee (if applicable).

- **Products**
  - pizzas, burgers, drinks.
  - include category, description, image, and price.
  - pizzas can change categories over the year.

- **Stores**
  - each store handles multiple orders.
  - includes address, postal code, city, and province.

- **Employees**
  - each works in one store.
  - role: `"cook"` or `"delivery"`.
  - for delivery orders, store delivery date/time and responsible employee.

---

### 🧩 Exercise 1 – *Customer Order View*

Retrieve a complete order summary, showing the customer, products, store, and delivery info.

#### 📜 Query File
`queries/nivel2-pizzeria-view.js`

##### Output Example

```json
{
  "order_date": "2025-10-16T19:00:00Z",
  "order_type": "delivery",
  "total_price": 61.0,
  "customer": {
    "name": "True Person",
    "address": {
      "street": "Right Street",
      "number": "42b",
      "floor": "3 1",
      "postal_code": "08015"
    },
    "phone": "62819321"
  },
  "store": {
    "city": "Barcelona",
    "province": "Catalonia"
  },
  "delivery": {
    "date": "2025-10-16T19:30:00Z",
    "employee": {
      "name": "Alex Johnson",
      "phone": "678912345"
    }
  },
  "products": [
    { "name": "Pizza Margarita (Thin dough)", "quantity": 1, "unit_price": 8 },
    { "name": "Pizza BBQ (Normal dough)", "quantity": 2, "unit_price": 12 },
    { "name": "Double Hamburger", "quantity": 1, "unit_price": 8 },
    { "name": "Coke", "quantity": 2, "unit_price": 2.5 }
  ]
}
```

## 💻 Technologies Used

- MongoDB 6.0 (Dockerized)
- Mongo Express (web admin)
- Docker & Docker Compose  
- JavaScript (Mongo Shell queries)
- Git & GitHub

---

## 💻 Docker Setup
The project includes a `docker-compose.yml` file that launches two services:

- 🗄️ **MongoDB** container with both initialized databases:
  - `optics` (Level 1)
  - `pizzeria` (Level 2)
- 🌐 **Mongo Express** container for managing and visualizing both databases through a web UI.

Example:

```yaml
version: "3.8"

services:
  mongo:
    image: mongo:latest
    container_name: mongodb
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: admin123
    ports:
      - "27018:27017"
    volumes:
      - ./docker/mongo-init:/docker-entrypoint-initdb.d
      - ./data:/data/db

  mongo-express:
    image: mongo-express:latest
    container_name: mongo-express
    restart: always
    depends_on:
      - mongo
    ports:
      - "8090:8081"
    environment:
      ME_CONFIG_MONGODB_SERVER: mongo
      ME_CONFIG_MONGODB_ADMINUSERNAME: admin
      ME_CONFIG_MONGODB_ADMINPASSWORD: admin123
      ME_CONFIG_BASICAUTH_USERNAME: admin
      ME_CONFIG_BASICAUTH_PASSWORD: admin123
```

Once the containers start, both databases (`optics` and `pizzeria`) are automatically initialized from the .js scripts located in:
```csharp
docker/mongo-init/
├── optics-init.js
└── pizzeria-init.js
```

---

## ▶️ Execution

### 🐳 Start the containers

From the `/docker` directory, run:

```sh
docker-compose up -d
```

This will start:

- **MongoDB** (on port 27018)
- **Mongo Express** (on port 8090)

Once started, access the web UI at:

👉 [http://localhost:8090](http://localhost:8090)

#### Run the queries

In the Mongo shell or Mongo Express Aggregation Pipeline section, execute the queries found in:

```bash
/queries/exercise1-customer-view-structured.js
/queries/exercise2-glasses-view-structured.js
/queries/nivel2-pizzeria-view.js
```
