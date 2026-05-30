// server.js
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Auth
app.post('/api/v1/user/login', (req, res) => {
  res.json({
    status: { code: 2000, message: "success" },
    user: {
      user_id: "1",
      username: req.body.username || "testuser",
      public_key: "pub_key_123",
      private_key: "priv_key_456"
    }
  });
});

app.post('/api/v1/user/register', (req, res) => {
  res.json({
    status: { code: 2000, message: "success" },
    user: {
      user_id: "2",
      username: req.body.username,
      public_key: "pub_key_789",
      private_key: "priv_key_000"
    }
  });
});

app.post('/api/v1/user/logout', (req, res) => {
  res.json({ status: { code: 2000, message: "success" } });
});

app.get('/api/v1/device/settings', (req, res) => {
  res.json({
    status: { code: 2000, message: "success" },
    image_settings: {
      company_url_icon: "", facebook_icon: "",
      google_plus_icon: "", personal_url_icon: "",
      tumblr_icon: "", twitter_icon: "", youtube_icon: ""
    },
    twitter_settings: {
      consumer_key: "dummy_key",
      consumer_key_secret: "dummy_secret",
      sharing_action: { like: false, post: false },
      sharing_default: { like: false, post: false }
    },
    facebook_settings: {
      api_id: "dummy_fb_id",
      app_secret: "dummy_fb_secret",
      scope: "email",
      force_user_auth_enabled: false,
      timelin_sharing_enabled: false,
      timeline_sharing_action: {
        comment: false, follow: false,
        like: false, post: false,
        subscribe: false, watch: false
      },
      timeline_sharing: {
        comment: false, follow: false,
        like: false, post: false,
        subscribe: false, watch: false
      }
    },
    chunk_upload_settings: {
      max_chuck_size: 512000,
      max_number_of_retries: 3
    }
  });
});

app.get('/api/v1/user/profile', (req, res) => {
  res.json({
    status: { code: 2000, message: "success" },
    profile: { user_id: "1", username: "testuser" }
  });
});

app.get('/api/v1/sharing/text', (req, res) => {
  res.json({
    status: { code: 2000, message: "success" },
    email: { share_keek_subject: "Check this out!" },
    sms: { share_keek: "Watch my keek!" },
    twitter: { auto_share_keek: "Shared!", auto_share_like: "Liked!" }
  });
});

app.get('/api/v1/account/email-settings', (req, res) => {
  res.json({
    status: { code: 2000, message: "success" },
    settings: {
      follow_enabled: true, comment_enabled: true,
      keek_enabled: true, follow_requests_enabled: true,
      private_messages_enabled: true, subscribe_enabled: true,
      conversation_tracking_enabled: false,
      mentions_enabled: true, subscriptions_enabled: true,
      like_enabled: true
    }
  });
});

app.get('/api/v1/account/comment-settings', (req, res) => {
  res.json({ status: { code: 2000, message: "success" }, comment_settings: 0 });
});

app.get('/api/v1/keeks/latest', (req, res) => {
  res.json({ status: { code: 2000 }, keeks: [] });
});

app.get('/api/v1/keeks/featured', (req, res) => {
  res.json({ status: { code: 2000 }, keeks: [] });
});

// Catch-all
app.all('*', (req, res) => {
  console.log(`UNKNOWN: ${req.method} ${req.url}`, req.body);
  res.json({ status: { code: 2000, message: "success" } });
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Keek Server running!');
});