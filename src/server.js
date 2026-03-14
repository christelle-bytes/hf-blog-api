//1//
//on import le app ici et on lance le serveur 
import  app from "./app.js";

//etablir la connection avec la base de donné
import { connectDb } from "./db/connect.js";

await connectDb()
//=====================//

// console.log(process.env.port);


const PORT =process.env.PORT ?? 3000
app.listen(PORT,()=>{
    console.log(`serveur démarré sur le port ${PORT},
        Lien http://localhost:${PORT} !` );
    
})