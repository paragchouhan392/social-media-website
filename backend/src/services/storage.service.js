const ImageKit = require('@imagekit/nodejs');

//imagekit is a cloud storage provider that is used to store the file and give the URL 

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer){
  const result = await imagekit.files.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg"
  })
  return result;
}

module.exports = uploadFile;