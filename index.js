const express = require('express');
const cors = require('cors');
const app = express();

// Diğer cihazların erişebilmesi için CORS'u açıyoruz
app.use(cors());
app.use(express.json());

// Örnek bir veri yolu (Endpoint)
app.get('/', (req, res) => {
  res.json({ mesaj: "API şu an canlıda ve çalışıyor!", durum: "Başarılı" });
});

// Render'ın vereceği portu kullan, yoksa 3000'i aç
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda hazır.`);
});