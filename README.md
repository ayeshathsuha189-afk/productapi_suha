# Simple Product Catalog API

## 1. Project Description 📝

This project implements a simple *Product Catalog API* using *Node.js* and *Express.js*. The API serves product data from an in-memory JavaScript array (no database is required) and exposes three distinct GET endpoints for data retrieval. It includes a basic HTML frontend (index.html) to dynamically consume and display the data.

### Technologies Used
* *Back-End:* Node.js, Express.js
* *Front-End:* HTML5, CSS3, Vanilla JavaScript (using the fetch() API)

---

## 2. Project Structure 📂

The project repository includes the following file and folder organization:

product-catalog-api/ ├── public/ │ └── index.html # The simple frontend page to display products. ├── products.js # In-memory JavaScript array containing all product data. ├── server.js # The main Express server implementing the API logic. ├── package.json

├── .gitignore # Excludes the node_modules/ folder. └── README.md # This documentation file.


---

## 3. API Documentation 🌐

The API runs on *Port 3000. The base URL is http://localhost:3000. All endpoints return data in **JSON format*.

| Endpoint | HTTP Method | Description | Sample Response |
| :--- | :--- | :--- | :--- |
| /products | GET | Returns an array of *all* products in the data array. | See Sample 1 |
| /products/categories | GET | Returns an object containing a list of *unique product categories*. | See Sample 2 |
| /products/instock | GET | Returns an array of products where inStock is *true*. | See Sample 1 (filtered) |

### Sample Responses

[
    {
        "id": 1,
        "name": "Laptop Pro",
        "category": "Electronics",
        "price": 45000,
        "inStock": true
    },
    {
        "id": 2,
        "name": "Smartphone X",
        "category": "Electronics",
        "price": 25000,
        "inStock": true
    },
    {
        "id": 3,
        "name": "Office Chair",
        "category": "Furniture",
        "price": 7500,
        "inStock": true
    },
    {
        "id": 4,
        "name": "Desk Lamp",
        "category": "Furniture",
        "price": 1500,
        "inStock": false
    },
    {
        "id": 5,
        "name": "Wireless Mouse",
        "category": "Accessories",
        "price": 500,
        "inStock": true
    },
    {
        "id": 6,
        "name": "USB-C Hub",
        "category": "Accessories",
        "price": 2000,
        "inStock": false
    }
]
4. Installation & Setup Instructions ⚙️
Follow these steps to set up and run the project locally:

How to clone the repository:

Bash

git clone [YOUR_GITHUB_REPOSITORY_LINK]
cd product-catalog-api
How to install dependencies:

Bash

npm install
How to run the server:

Bash

node server.js
The server will start on http://localhost:3000.

How to access the API and frontend:

Frontend: Open your browser and navigate to http://localhost:3000/.

API Test: You can test endpoints by visiting URLs like http://localhost:3000/products/categories.

5. GitHub Repository Link 🔗
The link to the public repository containing this project:

[INSERT ACTUAL GITHUB REPOSITORY LINK HERE]

6. Author Information 👤
Submitted by: [Ayeshath Suha]