const PostModel = require("../models/post_model");

//Création des articles
module.exports.createArticle = async (req, res) => {

    try {

        if (!req.body.title) {
            return res.status(400).json({
                message: "Veuillez entrer un titre"
            });
        }

        const post = await PostModel.create({
            title: req.body.title,
            description: req.body.description,
            content: req.body.content,
            price: req.body.price,
            imagePath: req.body.imagePath,
        });

        res.status(201).json(post);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

//Récuparation des Articles
module.exports.recupArticle = async (req, res)  => {
    try {
        const posts = await PostModel.find();
        res.status(200).json(posts)
    }
    catch(error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}

//Modification de l'article
module.exports.modifyArticle = async (req, res) => {

    try {

        const updatePost = await PostModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        // Vérification si l'article existe
        if (!updatePost) {
            return res.status(400).json({
                message: "Cet article n'existe pas"
            });
        }

        res.status(200).json(updatePost);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

//Suppression de l'article
module.exports.deleteArticle = async (req, res) => {
    try{
        const deletePost = await PostModel.findByIdAndDelete(req.params.id);
        if(!deletePost) {
           return res.status(404).json({
                message: "Cet article n'existe pas"
            })
        }
        return res.status(200).json({
            message: "Article supprimer avec succès"
        });

    } catch(error) {
        res.status(500).json({
            message: "Erreur serveur lors de la suppression de l'article"
        })
    }
}