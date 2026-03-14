//6//
import { Article } from "../models/Article.js";//on appelle le model et on creer l'article

export async function createArticle(payload) {
        return Article.create(payload)
}

export async function getArticleById(id) {
        return Article.findById(id)
}

export async function deleteArticleById(id) {
        return Article.findByIdAndDelete(id)
}
export async function updateArticleById(id, payload) {
        return Article.findByIdAndUpdate(id, payload, {
                returnDocument: "after",
                runValidators: true
        })
}

export  async function listArticles({ page = 1, limit = 10, search }) {
        const safePage = Math.max(Number(page) || 1, 1)
        const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50)
        const filter={}
        if (search) {
                filter.title = { $regex: search, $options: "i" }
        }

        const [items, total] = await Promise.all([
                Article.find(filter)
                        .sort({ createAt: -1 })
                        .skip((safePage - 1) * safeLimit)
                        .limit(safeLimit),
                Article.countDocuments(filter)
        ]);

        return {
                items,
                meta: { page: safePage , limit: safeLimit, total }
        }
}