//2'//
export function notFound(req,res){
    res.status(404).json({
        
        error:{
            message:"not Found"
        }, path:req.originalUrl
    })
}