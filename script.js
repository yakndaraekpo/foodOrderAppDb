const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

// ==== 1. Define Schemas & Models ====

// User Schema
const userSchema = mongoose.Schema({
  id: { type: String, required: true },
  userName: { type: String, required: true },
  fullName: { type: String, required: true },
  emailId: { type: String, required: true },
  phoneNo: { type: Number, required: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, required: true, default: false },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const userModel = mongoose.model("users", userSchema);

// User Session Schema
const userSessionSchema = mongoose.Schema({
  id: { type: String, required: true },
  userId: { type: String, required: true },
  sessionToken: { type: String, default: null },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const userSessionModel = mongoose.model("userSessions", userSessionSchema);

// Category Schema
const categorySchema = mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const categoryModel = mongoose.model("categories", categorySchema);

// Cuisine Schema
const cuisineSchema = mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const cuisineModel = mongoose.model("cuisines", cuisineSchema);

// Food Item Schema
const foodItemSchema = mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  categoryId: { type: String, required: true },
  cuisineId: { type: String, required: true },
  isVeg: { type: Boolean, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const foodItemsModel = mongoose.model("foodItems", foodItemSchema);

// Cart Schema
const cartSchema = mongoose.Schema({
  id: { type: String, required: true },
  userId: { type: String, required: true },
  restaurantId: { type: String, required: true },
  orderTotalPrice: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const cartModel = mongoose.model("carts", cartSchema);

// Cart Item Schema
const cartItemSchema = mongoose.Schema({
  id: { type: String, required: true },
  cartId: { type: String, required: true },
  fooditemId: { type: String, required: true },
  fooditemPrice: { type: Number, required: true },
  unitsInCart: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const cartItemModel = mongoose.model("cartItems", cartItemSchema);

// Order Schema
const orderSchema = mongoose.Schema({
  id: { type: String, required: true },
  userId: { type: String, required: true },
  restaurantId: { type: String, required: true },
  orderTotalPrice: { type: Number, required: true },
  shippingDetailsId: { type: String, required: true },
  orderStatus: { type: String },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const orderModel = mongoose.model("orders", orderSchema);

// Order Item Schema
const orderItemSchema = mongoose.Schema({
  id: { type: String, required: true },
  orderId: { type: String, required: true },
  fooditemId: { type: String, required: true },
  fooditemPrice: { type: Number, required: true },
  unitsPurchased: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const orderItemModel = mongoose.model("orderItems", orderItemSchema);

// Shipping Details Schema
const shippingDetailsSchema = mongoose.Schema({
  id: { type: String, required: true },
  shippingAddress: { type: String, required: true },
  emailId: { type: String, required: true },
  phoneNo: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const shippingDetailsModel = mongoose.model("shippingDetails", shippingDetailsSchema);

// Restaurant Schema
const restaurantSchema = mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  contact: { type: Number, required: true },
  image: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const restaurantModel = mongoose.model("restaurants", restaurantSchema);

// Menu Schema
const menuSchema = mongoose.Schema({
  id: { type: String, required: true },
  restaurantId: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const menuModel = mongoose.model("menus", menuSchema);

// Menu Item Schema
const menuItemSchema = mongoose.Schema({
  id: { type: String, required: true },
  menuId: { type: String, required: true },
  fooditemId: { type: String, required: true },
  fooditemPrice: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdTs: { type: Date, default: new Date() },
  updatedTs: { type: Date, default: new Date() },
});
const menuItemModel = mongoose.model("menuItems", menuItemSchema);


// ==== 2. Database Connection and Bulk Insertion ====

mongoose.connect(
  "mongodb://localhost:27017/FoodOrderAppDb",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
).then(async () => {
  console.log("Connected to MongoDB");
  await insertAllData();
}).catch((error) => {
  console.error("Error connecting to MongoDB:", error);
});

// Insert data function
async function insertData(schemaModel, jsonFile) {
  try {
    const filePath = path.join(__dirname, jsonFile);
    const jsonData = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (Array.isArray(jsonData)) {
      await schemaModel.insertMany(jsonData);
      console.log(`Successfully inserted data from ${jsonFile}`);
    } else {
      console.error(`Data format in ${jsonFile} is not valid.`);
    }
  } catch (error) {
    console.error(`Error processing file ${jsonFile}:`, error);
  }
}

// Insert all collections
async function insertAllData() {
  try {
    await insertData(userModel, "data/users.json");
    await insertData(userSessionModel, "data/userSessions.json");
    await insertData(categoryModel, "data/categories.json");
    await insertData(cuisineModel, "data/cuisines.json");
    await insertData(menuModel, "data/menus.json");
    await insertData(menuItemModel, "data/menuItems.json");
    await insertData(orderModel, "data/orders.json");
    await insertData(orderItemModel, "data/orderItems.json");
    await insertData(restaurantModel, "data/restaurants.json");
    await insertData(shippingDetailsModel, "data/shippingDetails.json");
    await insertData(foodItemsModel, "data/foodItems.json");
    await insertData(cartModel, "data/carts.json");
    await insertData(cartItemModel, "data/cartItems.json");
  } catch (error) {
    console.error("Error inserting all data:", error);
  } finally {
    mongoose.connection.close();
    console.log("Connection closed");
  }
}


// ==== 3. Query Examples (Not auto-executed; run as needed) ====

// Get vegetarian food items
async function getVegetarianFoodItems() {
  try {
    const vegetarianItems = await foodItemsModel.find({ isVeg: true });
    console.log("Vegetarian Food Items:", vegetarianItems);
    return vegetarianItems;
  } catch (error) {
    console.error("Error fetching vegetarian food items:", error);
  }
}

// Get Italian cuisine food items (assuming cuisineId for Italian is known)
async function getItalianFoodItems(italianCuisineId) {
  try {
    const italianItems = await foodItemsModel.find({ cuisineId: italianCuisineId });
    console.log("Italian Food Items:", italianItems);
    return italianItems;
  } catch (error) {
    console.error("Error fetching Italian food items:", error);
  }
}

// Orders in a price range
async function getOrdersInPriceRange(min, max) {
  try {
    const orders = await orderModel.find({
      orderTotalPrice: { $gte: min, $lte: max }
    });
    console.log(`Orders between $${min} and $${max}:`, orders);
    return orders;
  } catch (error) {
    console.error("Error fetching orders in price range:", error);
  }
}

// Get restaurant names and addresses
async function getRestaurantNamesAndAddresses() {
  try {
    const restaurants = await restaurantModel.find({}, "name address");
    console.log("Restaurant Names and Addresses:", restaurants);
    return restaurants;
  } catch (error) {
    console.error("Error fetching restaurants:", error);
  }
}

// Get orders placed after a certain date
async function getOrdersPlacedAfter(dateObj) {
  try {
    const orders = await orderModel.find({ createdTs: { $gt: dateObj } });
    console.log(`Orders placed after ${dateObj.toISOString()}:`, orders);
    return orders;
  } catch (error) {
    console.error("Error fetching orders after date:", error);
  }
}

// Get user info by full name
async function getUserInfoByFullName(fullName) {
  try {
    const user = await userModel.findOne({ fullName }, "userName emailId");
    if (user) {
      console.log("User Information:", user);
    } else {
      console.log("User not found");
    }
    return user;
  } catch (error) {
    console.error("Error fetching user info:", error);
  }
}

// Get lowest order total
async function getLowestOrderTotal() {
  try {
    const lowestOrder = await orderModel.findOne().sort({ orderTotalPrice: 1 });
    if (lowestOrder) {
      console.log("Least Expensive Order:", lowestOrder);
    } else {
      console.log("No orders found");
    }
    return lowestOrder;
  } catch (error) {
    console.error("Error fetching lowest order total:", error);
  }
}

// Count "Veg Pizza" menu items
async function countVegPizzaMenuItems() {
  try {
    const count = await menuItemModel.countDocuments({ fooditemId: "Veg Pizza" });
    console.log("Number of Veg Pizzas:", count);
    return count;
  } catch (error) {
    console.error("Error counting Veg Pizzas:", error);
  }
}

// Count orders by restaurant
async function countOrdersByRestaurant() {
  try {
    const orderCounts = await orderModel.aggregate([
      { $group: { _id: "$restaurantId", count: { $sum: 1 } } }
    ]);
    console.log("Order counts by restaurant:", orderCounts);
    return orderCounts;
  } catch (error) {
    console.error("Error aggregating orders by restaurant:", error);
  }
}

// Find distinct categories in foodItems
async function findDistinctCategories() {
  try {
    const distinctCategories = await foodItemsModel.distinct("categoryId");
    console.log("Distinct Categories:", distinctCategories);
    return distinctCategories;
  } catch (error) {
    console.error("Error retrieving distinct categories:", error);
  }
}



