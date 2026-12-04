const Imagekit= require("imagekit")

const imagekit = new ImageKit({
    publicKey: public_b2hWqnRgByiZOWuXc9zRDFjIlWE,
    privateKey:private_4lVWxmBEF2G93NV2owigD3yuuGI ,
    urlEndpoint: "https://ik.imagekit.io/g8pjhoikg",
});

async function uplaodfile(file,filename){

    const resule =  await imagekit.upload({
        file:file,
        filename:filename,
    
    })

    return result

}

module.exports={
    uplaodfile
}