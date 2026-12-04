const Imagekit= require("imagekit")

const imagekit = new Imagekit({
    publicKey:"public_b2hWqnRgByiZOWuXc9zRDFjIlWE=",
    privateKey:"private_4lVWxmBEF2G93NV2owigD3yuuGI=" ,
    urlEndpoint:"https://ik.imagekit.io/g8pjhoikg",
});

async function uplaodfile(file,filename){

    const result=  await imagekit.upload({
        file:file,
        fileName:filename,
    
    })

    return result

}

module.exports={
    uplaodfile
}