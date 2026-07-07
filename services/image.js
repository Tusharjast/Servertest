const Imagekit = require('imagekit');


const imagekit = new Imagekit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT,
});


async function uploadImage(file) {

    try{
        const response = await imagekit.upload({
            file : file.buffer.toString('base64'),
            fileName : `image_${Date.now()}`
        });
        return response;
    }
    catch(err){
        console.log(err);
        throw err;
    }
}

module.exports = uploadImage;