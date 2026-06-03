import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Check sales
const [sales] = await connection.execute('SELECT * FROM sales ORDER BY saleDate DESC LIMIT 5');
console.log("Recent sales:", JSON.stringify(sales, null, 2));

// Check sale items
const [items] = await connection.execute('SELECT * FROM saleItems ORDER BY createdAt DESC LIMIT 5');
console.log("Recent items:", JSON.stringify(items, null, 2));

await connection.end();
