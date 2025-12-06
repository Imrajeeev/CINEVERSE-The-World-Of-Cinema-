//*****user****
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    plan: { type: String, default: "Free" },
    profiles: [{ type: mongoose.Schema.Types.ObjectId, ref: "Profile" }],
    settings: { type: mongoose.Schema.Types.ObjectId, ref: "Settings" },
    devices: [{ type: mongoose.Schema.Types.ObjectId, ref: "Device" }],
    lastLogin: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);

//****profile****
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    name: { type: String, required: true },
    avatar: { type: String, default: "" },

    language: { type: String, default: "English" },
    maturityLevel: { type: String, default: "18+" },
    autoplayNext: { type: Boolean, default: true },
    autoplayPreview: { type: Boolean, default: true },
    theme: { type: String, default: "dark" },

    watchHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: "History" }],
    continueWatching: [{ type: mongoose.Schema.Types.ObjectId, ref: "ContinueWatch" }],
    watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Watchlist" }]
}, { timestamps: true });

module.exports = mongoose.model("Profile", profileSchema);

//****Anime**** 
const mongoose = require("mongoose");

const animeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String, required: true },
    synopsis: { type: String, required: true },

    genres: [{ type: String }],
    releaseYear: { type: Number },

    episodes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Episode" }]
}, { timestamps: true });

module.exports = mongoose.model("Anime", animeSchema);

//****Episode**** 
const mongoose = require("mongoose");

const episodeSchema = new mongoose.Schema({
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: "Anime", required: true },

    number: { type: Number, required: true },
    title: { type: String, required: true },
    videoUrl: { type: String, required: true },
    duration: { type: String, default: "24:00" }
}, { timestamps: true });

module.exports = mongoose.model("Episode", episodeSchema);


//****History****

const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: "Profile", required: true },
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: "Anime", required: true },
    episodeId: { type: mongoose.Schema.Types.ObjectId, ref: "Episode", required: true },

    timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("History", historySchema);


//****ContinueWatch****

const mongoose = require("mongoose");

const continueSchema = new mongoose.Schema({
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: "Profile", required: true },
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: "Anime", required: true },
    episodeId: { type: mongoose.Schema.Types.ObjectId, ref: "Episode", required: true },

    progress: { type: Number, default: 0 }, // 0–100%
    lastWatched: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("ContinueWatch", continueSchema);

//****Watchlist**** 

const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: "Profile", required: true },
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: "Anime", required: true },

    addedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Watchlist", watchlistSchema);


//****Comments**** 

const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: "Profile", required: true },
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: "Anime", required: true },
    episodeId: { type: mongoose.Schema.Types.ObjectId, ref: "Episode", required: true },

    comment: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);


//****Settings**** 

const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    account: {
        email: { type: String },
        phone: { type: String }
    },

    security: {
        twoFactor: { type: Boolean, default: false },
        deviceLimit: { type: Number, default: 4 },
        loginAlerts: { type: Boolean, default: true }
    },

    playback: {
        quality: { type: String, default: "Auto" },
        subtitles: { type: String, default: "English" },
        audio: { type: String, default: "Japanese" }
    },

    privacy: {
        shareData: { type: Boolean, default: false },
        searchHistory: { type: Boolean, default: true }
    },

    notifications: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
        app: { type: Boolean, default: true }
    }
}, { timestamps: true });

module.exports = mongoose.model("Settings", settingsSchema);


//****Device****

const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    deviceName: { type: String },
    ipAddress: { type: String },

    loginTime: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Device", deviceSchema);