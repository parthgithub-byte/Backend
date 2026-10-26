// we keep changing/ variable code in the service folder, eg. the clous storage provider can keep on changing for a project based on pricing and quality.

const {ImageKit} = require('@imagekit/nodejs');

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer){
    const result = await client.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })

    return result;
}

module.exports = uploadFile;