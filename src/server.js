const app = require('./app');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db'); // tambahkan sequelize
const Menu = require('./models/Menu'); // import model agar bisa disinkronkan

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  try {
    // Sinkronisasi model ke database
    await sequelize.sync({ alter: true }); 
    // ⚙️ opsi:
    //    alter: true → update struktur tabel agar sesuai model (aman untuk dev)
    //    force: true → hapus dan buat ulang tabel setiap run (gunakan hanya untuk testing)

    console.log('✅ Database synchronized successfully');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ Error syncing database:', err);
  }
});
