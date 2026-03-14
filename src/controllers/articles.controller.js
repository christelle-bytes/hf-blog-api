//5//
import mongoose from "mongoose";
import { createArticle, deleteArticleById, getArticleById, listArticles, updateArticleById } from "../services/articles.service.js";

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id)
}

export async function create(req, res, next) {
    try {
        const article = await createArticle(req.body)
        return res.status(201).json({ data: article })
    } catch (error) {
        return next(error)
    }
}

export async function getOne(req, res, next) {
    const { id } = req.params;

    try {
        if (!isValidObjectId(id))
            return res.status(400).json({
                error: {
                    message: "Invalid id"
                }
            })

        const article = await getArticleById(id)

        if (!article) {
            return res.status(404).json({
                error: {
                    message: "Article not Found"
                }
            })
        }

        return res.status(200).json({
            data: article
        })

    } catch (error) {
        return next(error)
    }
}


export async function remove(req, res, next) {
    const { id } = req.params;

    try {
        if (!isValidObjectId(id))
            return res.status(400).json({
                error: {
                    message: "Invalid id"
                }
            })

        const article = await deleteArticleById(id)

        if (!article) {
            return res.status(404).json({
                error: {
                    message: "Article not Found"
                }
            })
        }

        return res.status(200).json({
            message: "article supprimé"
        })

    } catch (error) {
        return next(error)
    }
}
export async function upDate(req, res, next) {

    try {
        const { id } = req.params;
        if (!isValidObjectId(id))
            return res.status(400).json({
                error: {
                    message: "Invalid id"
                }
            })

        const article = await updateArticleById(id,req.body)
        // console.log(article)

        if (!article) {
            return res.status(404).json({
                error: {
                    message: "Article not Found"
                }
            })
        }

        return res.status(200).json({
            message: "article modifier avec success"
        })

    } catch (error) {
        return next(error)
    }
}

export async function list( req, res , next){
    try {
        const {page, limit , search}= req.query
        const result= await listArticles({page, limit , search})

        res.status(200).json({
            data:result.items, 
            meta:result.meta
        })
    } catch (error) {
         return next(error)
    }
}