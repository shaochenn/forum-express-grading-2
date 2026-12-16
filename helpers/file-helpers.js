const fs = require('fs')
const cloudinary = require('cloudinary').v2

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

const localFileHandler = file => {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null)
    const fileName = `upload/${file.originalname}`
    return fs.promises.readFile(file.path)
      .then(data => fs.promises.writeFile(fileName, data))
      .then(() => resolve(`/${fileName}`))
      .catch(err => reject(err))
  })
}

const cloudinaryFileHandler = file => {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null)
    return cloudinary.uploader.upload(file.path, { folder: 'upload' })
      .then(result => {
        resolve(result?.secure_url || null)
      })
      .catch(err => {
        reject(new Error(err?.message || JSON.stringify(err)))
      })
  })
}

module.exports = {
  localFileHandler,
  cloudinaryFileHandler
}
