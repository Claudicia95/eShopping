const mongoose = require('mongoose');

const postSchema = mongoose.Schema(
{
    title: { type: String, required: true },
    description: { type: String, required: true },
    content: { type: String, required: true },
    price: { type: Number, required: true },
    imagePath: { type: String, required: true },
},
{
    timestamps: true 
});

// Supprime le champ timestamp manuel car timestamps: true le gère

module.exports = mongoose.model('Post', postSchema);