-- =========================================
-- SMART VIDEO CMS v1.0
-- Database Schema
-- =========================================


CREATE TABLE videos (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    slug TEXT NOT NULL UNIQUE,

    video_url TEXT NOT NULL,

    ads_url TEXT NOT NULL,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP

);