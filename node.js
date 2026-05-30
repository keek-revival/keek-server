const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => res.send('✅ Keek Server'));

app.post('/api/v1/user/login', (req, res) => {
  res.json({ status: { code: 2000, message: "success" }, 
    user: { user_id: "1", username: req.body.username || "user", public_key: "pk", private_key: "sk" }
  });
});

app.get('/api/v1/device/settings', (req, res) => {
  res.json({ status: { code: 2000, message: "success" }, 
    image_settings: {}, twitter_settings: {}, facebook_settings: {}, chunk_upload_settings: {}
  });
});

app.all('*', (req, res) => res.json({ status: { code: 2000, message: "success" } }));

app.listen(process.env.PORT || 3000, () => console.log('✅ Server'));
