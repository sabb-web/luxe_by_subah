const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB কানেকশন (Render-এর জন্য এনভায়রনমেন্ট ভেরিয়েবল অথবা লোকাল লিংক)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/luxebysubah';

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('Database Connected Successfully!'))
  .catch(err => console.log(err));

// প্রোডাক্ট স্কিমা
const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    category: { type: String },
    image: { type: String }
});

const Product = mongoose.model('Product', productSchema);

// API: অ্যাডমিন লগইন
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'sabbirsubah' && password === '220173') {
        res.json({ success: true });
    } else {
        res.status(401).json({ success: false, message: 'ভুল ইউজারনেম বা পাসওয়ার্ড!' });
    }
});

// API: প্রোডাক্ট ফেচ করা
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// API: নতুন প্রোডাক্ট যোগ করা
app.post('/api/products', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json({ message: 'Product added successfully!' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to add product' });
    }
});

// API: প্রোডাক্ট ডিলিট করা
app.delete('/api/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted successfully!' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});