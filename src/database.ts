import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

let db: SQLiteDatabase | null = null;

const getDb = async (): Promise<SQLiteDatabase> => {
  if (db) return db;
  db = await SQLite.openDatabase({ name: 'myDatabase.db', location: 'default' });
  return db;
};

export type Category = {
  id: number;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  img: string;
  categoryId: number;
};

export type User = {
  id: number;
  username: string;
  password: string;
  role: string;
};

export type CartItem = {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  name?: string;
  price?: number;
  img?: string;
};

export type Order = {
  id: number;
  userId: number;
  date: string;
  total: number;
  status: string;
};

export type OrderDetail = {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
  name?: string;
  img?: string;
};

const initialCategories: Category[] = [
  { id: 1, name: 'Áo' },
  { id: 2, name: 'Giày' },
  { id: 3, name: 'Balo' },
  { id: 4, name: 'Mũ' },
  { id: 5, name: 'Túi' },
];
const initialProducts: Product[] = [
    { id: 1, name: 'Áo sơ mi', price: 250000, img: 'shopping.webp', categoryId: 1 },
    { id: 2, name: 'Giày sneaker', price: 1100000, img: 'shopping_1.webp', categoryId: 2 },
    { id: 3, name: 'Balo thời trang', price: 490000, img: 'shopping_2.webp', categoryId: 3 },
    { id: 4, name: 'Mũ lưỡi trai', price: 120000, img: 'shopping_3.webp', categoryId: 4 },
    { id: 5, name: 'Túi xách nữ', price: 980000, img: 'shopping_4.webp', categoryId: 5 },
];

export const initDatabase = async (onSuccess?: () => void): Promise<void> => {
    try {
      const database = await getDb();
 
      database.transaction((tx) => {
        tx.executeSql('CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY, name TEXT)');
        initialCategories.forEach((category) => {
          tx.executeSql('INSERT OR IGNORE INTO categories (id, name) VALUES (?, ?)', [category.id, category.name]);
        });
 
        tx.executeSql(`CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          price REAL,
          img TEXT,
          categoryId INTEGER,
          FOREIGN KEY (categoryId) REFERENCES categories(id)
        )`);
 
        initialProducts.forEach((product) => {
          tx.executeSql('INSERT OR IGNORE INTO products (id, name, price, img, categoryId) VALUES (?, ?, ?, ?, ?)',
            [product.id, product.name, product.price, product.img, product.categoryId]);
          
          // Cập nhật lại hình ảnh cho các sản phẩm khởi tạo (để chắc chắn lấy hình mới)
          tx.executeSql('UPDATE products SET img = ? WHERE id = ?', [product.img, product.id]);
        });

         tx.executeSql(
            `CREATE TABLE IF NOT EXISTS users (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              username TEXT UNIQUE,
              password TEXT,
              role TEXT
            )`,
            [],
            () => console.log('✅ Users table created'),
            (_, error) => console.error('❌ Error creating users table:', error)
          );

          tx.executeSql(
            `INSERT INTO users (username, password, role)
            SELECT 'admin', '123456', 'admin'
            WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'admin')`,
            [],
            () => console.log('✅ Admin user added'),
            (_, error) => console.error('❌ Error inserting admin:', error)
          );

          tx.executeSql(
            `CREATE TABLE IF NOT EXISTS cart_items (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              userId INTEGER,
              productId INTEGER,
              quantity INTEGER,
              FOREIGN KEY (userId) REFERENCES users(id),
              FOREIGN KEY (productId) REFERENCES products(id)
            )`,
            [],
            () => console.log('✅ Cart table created'),
            (_, error) => console.error('❌ Error creating cart table:', error)
          );

          tx.executeSql(
            `CREATE TABLE IF NOT EXISTS orders (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              userId INTEGER,
              date TEXT,
              total REAL,
              status TEXT,
              FOREIGN KEY (userId) REFERENCES users(id)
            )`,
            [],
            () => console.log('✅ Orders table created'),
            (_, error) => console.error('❌ Error creating orders table:', error)
          );

          tx.executeSql(
            `CREATE TABLE IF NOT EXISTS order_details (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              orderId INTEGER,
              productId INTEGER,
              quantity INTEGER,
              price REAL,
              FOREIGN KEY (orderId) REFERENCES orders(id),
              FOREIGN KEY (productId) REFERENCES products(id)
            )`,
            [],
            () => console.log('✅ Order details table created'),
            (_, error) => console.error('❌ Error creating order details table:', error)
          );

      },
      (error) => console.error('❌ Transaction error:', error),
      () => {
        console.log('✅ Database initialized');
        if (onSuccess) onSuccess();
      });
 
    } catch (error) {
      console.error('❌ initDatabase outer error:', error);
    }
};
 
export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const database = await getDb();
    const results = await database.executeSql('SELECT * FROM categories');
    const items: Category[] = [];
    const rows = results[0].rows;
    for (let i = 0; i < rows.length; i++) {
      items.push(rows.item(i));
    }
    return items;
  } catch (error) {
    console.error('❌ Error fetching categories:', error);
    return [];
  }
};

export const addCategory = async (name: string) => {
  try {
    const database = await getDb();
    await database.executeSql('INSERT INTO categories (name) VALUES (?)', [name]);
    console.log('✅ Category added');
  } catch (error) {
    console.error('❌ Error adding category:', error);
  }
};

export const updateCategory = async (id: number, name: string) => {
  try {
    const database = await getDb();
    await database.executeSql('UPDATE categories SET name = ? WHERE id = ?', [name, id]);
    console.log('✅ Category updated');
  } catch (error) {
    console.error('❌ Error updating category:', error);
  }
};

export const deleteCategory = async (id: number) => {
  try {
    const database = await getDb();
    // Also delete associated products to maintain integrity (optional but good practice)
    await database.executeSql('DELETE FROM products WHERE categoryId = ?', [id]);
    await database.executeSql('DELETE FROM categories WHERE id = ?', [id]);
    console.log('✅ Category deleted');
  } catch (error) {
    console.error('❌ Error deleting category:', error);
  }
};

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const database = await getDb();
    const results = await database.executeSql('SELECT * FROM products');
    const items: Product[] = [];
    const rows = results[0].rows;
    for (let i = 0; i < rows.length; i++) {
      items.push(rows.item(i));
    }
    return items;
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    return [];
  }
};

export const addProduct = async (product: Omit<Product, 'id'>) => {
  try {
    const database = await getDb();
    await database.executeSql(
      'INSERT INTO products (name, price, img, categoryId) VALUES (?, ?, ?, ?)',
      [product.name, product.price, product.img, product.categoryId]
    );
    console.log('✅ Product added');
  } catch (error) {
    console.error('❌ Error adding product:', error);
  }
};

export const updateProduct = async (product: Product) => {
    try {
      const database = await getDb();
      await database.executeSql(
        'UPDATE products SET name = ?, price = ?, categoryId = ?, img = ? WHERE id = ?',
        [product.name, product.price, product.categoryId, product.img, product.id]
      );
      console.log('✅ Product updated with image');
    } catch (error) {
      console.error('❌ Error updating product:', error);
    }
};
 
export const deleteProduct = async (id: number) => {
  try {
    const database = await getDb();
    await database.executeSql('DELETE FROM products WHERE id = ?', [id]);
    console.log('✅ Product deleted');
  } catch (error) {
    console.error('❌ Error deleting product:', error);
  }
};

export const fetchProductsByCategory = async (categoryId: number): Promise<Product[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      'SELECT * FROM products WHERE categoryId = ?',
      [categoryId]
    );

    const products: Product[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) {
      products.push(rows.item(i));
    }

    return products;
  } catch (error) {
    console.error('❌ Error fetching products by category:', error);
    return [];
  }
};

export const searchProductsByNameOrCategory = async (keyword: string): Promise<Product[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      `
      SELECT products.* FROM products
      JOIN categories ON products.categoryId = categories.id
      WHERE products.name LIKE ? OR categories.name LIKE ?
      `,
      [`%${keyword}%`, `%${keyword}%`]
    );

    const products: Product[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) {
      products.push(rows.item(i));
    }

    return products;
  } catch (error) {
    console.error('❌ Error searching by name or category:', error);
    return [];
  }
};

export const addUser = async (username: string, password: string, role: string): Promise<boolean> => {
  try {
    const db = await getDb();
    // Kiểm tra tên đăng nhập đã tồn tại chưa
    const [result] = await db.executeSql(
      'SELECT id FROM users WHERE username = ?', [username]
    );
    if (result.rows.length > 0) {
      console.log('⚠️ Username already exists:', username);
      return false;
    }
    await db.executeSql(
      'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
      [username, password, role]
    );
    console.log('✅ User added');
    return true;
  } catch (error) {
    console.log('⚠️ addUser failed:', error);
    return false;
  }
};


export const updateUser = async (user: User) => {
  try {
    const db = await getDb();
    await db.executeSql(
      'UPDATE users SET username = ?, password = ?, role = ? WHERE id = ?',
      [user.username, user.password, user.role, user.id]
    );
    console.log('✅ User updated');
  } catch (error) {
    console.error('❌ Error updating user:', error);
  }
};

export const deleteUser = async (id: number) => {
  try {
    const db = await getDb();
    await db.executeSql('DELETE FROM users WHERE id = ?', [id]);
    console.log('✅ User deleted');
  } catch (error) {
    console.error('❌ Error deleting user:', error);
  }
};

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql('SELECT * FROM users');
    const users: User[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) {
      users.push(rows.item(i));
    }
    return users;
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return [];
  }
};

export const getUserByCredentials = async (username: string, password: string): Promise<User | null> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password]
    );
    const rows = results.rows;
    if (rows.length > 0) {
      return rows.item(0);
    }
    return null;
  } catch (error) {
    console.error('❌ Error getting user by credentials:', error);
    return null;
  }
};

export const getUserById = async (id: number): Promise<User | null> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    const rows = results.rows;
    if (rows.length > 0) {
      return rows.item(0);
    }
    return null;
  } catch (error) {
    console.error('❌ Error getting user by id:', error);
    return null;
  }
};

// --- GIỎ HÀNG (CART) ---

export const addToCart = async (userId: number, productId: number, quantity: number = 1) => {
  try {
    const db = await getDb();
    // Check if product already in cart
    const [check] = await db.executeSql(
      'SELECT * FROM cart_items WHERE userId = ? AND productId = ?',
      [userId, productId]
    );
    if (check.rows.length > 0) {
      const existing = check.rows.item(0);
      await db.executeSql(
        'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
        [quantity, existing.id]
      );
    } else {
      await db.executeSql(
        'INSERT INTO cart_items (userId, productId, quantity) VALUES (?, ?, ?)',
        [userId, productId, quantity]
      );
    }
    console.log('✅ Added to cart');
  } catch (error) {
    console.error('❌ Error adding to cart:', error);
  }
};

export const getCartItems = async (userId: number): Promise<CartItem[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      `SELECT c.id, c.userId, c.productId, c.quantity, p.name, p.price, p.img 
       FROM cart_items c
       JOIN products p ON c.productId = p.id
       WHERE c.userId = ?`,
      [userId]
    );
    const items: CartItem[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      items.push(results.rows.item(i));
    }
    return items;
  } catch (error) {
    console.error('❌ Error getting cart items:', error);
    return [];
  }
};

export const updateCartQuantity = async (cartItemId: number, quantity: number) => {
  try {
    const db = await getDb();
    if (quantity <= 0) {
      await db.executeSql('DELETE FROM cart_items WHERE id = ?', [cartItemId]);
    } else {
      await db.executeSql('UPDATE cart_items SET quantity = ? WHERE id = ?', [quantity, cartItemId]);
    }
  } catch (error) {
    console.error('❌ Error updating cart quantity:', error);
  }
};

export const removeFromCart = async (cartItemId: number) => {
  try {
    const db = await getDb();
    await db.executeSql('DELETE FROM cart_items WHERE id = ?', [cartItemId]);
  } catch (error) {
    console.error('❌ Error removing from cart:', error);
  }
};

export const clearCart = async (userId: number) => {
  try {
    const db = await getDb();
    await db.executeSql('DELETE FROM cart_items WHERE userId = ?', [userId]);
  } catch (error) {
    console.error('❌ Error clearing cart:', error);
  }
};

// --- ĐƠN HÀNG (ORDERS) ---

export const placeOrder = async (userId: number, total: number, cartItems: CartItem[]) => {
  try {
    const db = await getDb();
    const date = new Date().toISOString();
    
    // Insert order
    await db.executeSql(
      'INSERT INTO orders (userId, date, total, status) VALUES (?, ?, ?, ?)',
      [userId, date, total, 'Chờ duyệt']
    );
    
    // Get inserted order ID
    const [orderRes] = await db.executeSql('SELECT last_insert_rowid() as orderId');
    const orderId = orderRes.rows.item(0).orderId;
    
    // Insert order details
    for (const item of cartItems) {
      await db.executeSql(
        'INSERT INTO order_details (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.productId, item.quantity, item.price]
      );
    }
    
    // Clear cart
    await clearCart(userId);
    console.log('✅ Order placed successfully');
    return true;
  } catch (error) {
    console.error('❌ Error placing order:', error);
    return false;
  }
};

export const getUserOrders = async (userId: number): Promise<Order[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      'SELECT * FROM orders WHERE userId = ? ORDER BY id DESC',
      [userId]
    );
    const orders: Order[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      orders.push(results.rows.item(i));
    }
    return orders;
  } catch (error) {
    console.error('❌ Error getting user orders:', error);
    return [];
  }
};

export const getAllOrders = async (): Promise<Order[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      'SELECT * FROM orders ORDER BY id DESC'
    );
    const orders: Order[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      orders.push(results.rows.item(i));
    }
    return orders;
  } catch (error) {
    console.error('❌ Error getting all orders:', error);
    return [];
  }
};

export const updateOrderStatus = async (orderId: number, status: string) => {
  try {
    const db = await getDb();
    await db.executeSql(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );
    console.log('✅ Order status updated');
  } catch (error) {
    console.error('❌ Error updating order status:', error);
  }
};

export const filterProductsByPrice = async (minPrice: number, maxPrice: number): Promise<Product[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      'SELECT * FROM products WHERE price >= ? AND price <= ? ORDER BY price ASC',
      [minPrice, maxPrice]
    );
    const products: Product[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      products.push(results.rows.item(i));
    }
    return products;
  } catch (error) {
    console.error('❌ Error filtering products by price:', error);
    return [];
  }
};
