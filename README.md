# S2.03–MongoDB–Structure-Level1

## 📄 Description – Exercise Statement

This project contains the solution for **MongoDB Structure – Level 1**, focusing on the modeling and querying of a NoSQL database for an optical store (*Óptica “Cul d’Ampolla”*).

---

### Exercise 1 – *Optics Store Database*

Design a MongoDB database for an **optical shop** that sells glasses and manages customers, employees, suppliers, and sales.

#### 🧩 Main Requirements

Store information about:

- **Suppliers**:
    - name, address (street, number, city, postal code, country),
    - phone, fax, VAT number.
    - A supplier can provide multiple brands of glasses.

- **Glasses**:
    - brand, graduation (left/right), lens color (left/right),
    - frame type *(floating, plastic, metallic)*,
    - frame color, price, and supplier reference.

- **Customers**:
    - name, address, phone, email, registration date,
    - and the customer who referred them (if any).

- **Employees**:
    - name, phone, email.

- **Sales**:
    - customer, employee, date/time of sale,
    - and an array `details` with glass references, quantities, and unit prices.

#### 💾 Collections

- `suppliers`
- `glasses`
- `customers`
- `employees`
- `sales`

#### 🧠 Structure & Relationships

- `suppliers` → (1:N) → `glasses`
- `customers` → (1:N) → `sales`
- `employees` → (1:N) → `sales`
- `glasses` → (N:1) → `suppliers`
- `sales.details[]` → references → `glasses`

The many-to-many relationship between **sales** and **glasses** is handled by the **embedded array** `details[]`.

---

### Exercise 2 – *Interface Perspective Queries*

Using the same database model, two interface perspectives are represented through aggregation queries.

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

## 💻 Technologies Used

- MongoDB 6.0 (Dockerized)
- Mongo Express (web admin)
- Docker & Docker Compose  
- JavaScript (Mongo Shell queries)
- Git & GitHub

---

## 💻 Technologies Used
The project includes a docker-compose.yml file that launches:
- A MongoDB container with an initialized optics database. 
- A Mongo Express container for managing the database visually.

Example:
```yaml
services:
  mongodb:
    image: mongo:6.0
    container_name: mongodb
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: admin123
    ports:
      - "27018:27017"
    volumes:
      - ./docker/mongo-init:/docker-entrypoint-initdb.d

  mongo-express:
    image: mongo-express
    container_name: mongo-express
    ports:
      - "8090:8081"
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: admin
      ME_CONFIG_MONGODB_ADMINPASSWORD: admin123
      ME_CONFIG_MONGODB_SERVER: mongodb
```

---

## ▶️ Execution

Start the containers:

```sh
docker-compose up -d
```

Then access Mongo Express at:
👉 http://localhost:8090

#### Run the queries

In the Mongo shell or Mongo Express Aggregation Pipeline section, execute the queries found in:

```bash
/queries/exercise1-customer-view-structured.js
/queries/exercise2-glasses-view-structured.js
```
