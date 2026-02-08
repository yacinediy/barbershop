import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'barbershop.db');
const db = new Database(dbPath, { verbose: console.log });

// Initialize database tables
try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT, 
      role TEXT DEFAULT 'ADMIN'
    );
    
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      duration INTEGER NOT NULL, -- in minutes
      category TEXT
    );
    
    CREATE TABLE IF NOT EXISTS barbers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      specialty TEXT,
      image TEXT,
      bio TEXT
    );
    
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT NOT NULL,
      customerPhone TEXT NOT NULL,
      date TEXT NOT NULL, -- ISO string
      serviceId INTEGER NOT NULL,
      barberId INTEGER NOT NULL,
      status TEXT DEFAULT 'PENDING',
      FOREIGN KEY(serviceId) REFERENCES services(id),
      FOREIGN KEY(barberId) REFERENCES barbers(id)
    );
    
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT,
      image TEXT,
      category TEXT,
      stock INTEGER DEFAULT 0
    );
    
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT NOT NULL,
      customerPhone TEXT NOT NULL,
      address TEXT NOT NULL,
      total REAL NOT NULL,
      status TEXT DEFAULT 'PENDING',
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY(orderId) REFERENCES orders(id),
      FOREIGN KEY(productId) REFERENCES products(id)
    );
  `);

  // Seed initial data if services table is empty
  const count = db.prepare('SELECT count(*) as count FROM services').get().count;
  if (count === 0) {
    console.log('Seeding database with initial data...');

    // Seed Services
    const insertService = db.prepare('INSERT INTO services (name, price, duration, category) VALUES (?, ?, ?, ?)');
    insertService.run('Classic Haircut', 35.00, 45, 'Hair');
    insertService.run('Beard Trim & Shape', 25.00, 30, 'Beard');
    insertService.run('Hot Towel Shave', 30.00, 45, 'Shave');
    insertService.run('The Royal Treatment', 60.00, 90, 'Combo');

    // Seed Products
    const insertProduct = db.prepare('INSERT INTO products (name, price, description, category, stock, image) VALUES (?, ?, ?, ?, ?, ?)');
    insertProduct.run('Premium Pomade', 22.00, 'High shine, strong hold water-based pomade.', 'Styling', 50, '/images/pomade.jpg');
    insertProduct.run('Matte Clay', 24.00, 'Natural look, medium hold texture clay.', 'Styling', 45, '/images/clay.jpg');
    insertProduct.run('Beard Oil - Sandalwood', 18.00, 'Nourishing oil to soften and condition.', 'Beard', 30, '/images/beard-oil.jpg');

    // Seed Barbers
    const insertBarber = db.prepare('INSERT INTO barbers (name, specialty, bio, image) VALUES (?, ?, ?, ?)');
    insertBarber.run('James "The Blade"', 'Fades & Designs', 'Master barber with 10 years experience.', '/images/barber1.jpg');
    insertBarber.run('Marcus', 'Classic Cuts & Shaves', 'Specializing in traditional hot towel shaves.', '/images/barber2.jpg');

    // Seed Admin User
    const insertUser = db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)');
    insertUser.run('admin@bladegold.com', 'admin123', 'ADMIN');
    console.log('Seeded admin user: admin@bladegold.com / admin123');
  }


  // Ensure Admin User exists
  const userCount = db.prepare('SELECT count(*) as count FROM users').get().count;
  if (userCount === 0) {
    const insertUser = db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)');
    insertUser.run('admin@bladegold.com', 'admin123', 'ADMIN');
    console.log('Seeded admin user: admin@bladegold.com / admin123');
  }

} catch (error) {
  console.error('Database initialization failed:', error);
}

export default db;
