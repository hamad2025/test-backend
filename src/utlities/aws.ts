import { S3 } from 'aws-sdk'

export async function uploadImages(files:Array<Express.Multer.File>) {
    return new Promise((resolve, reject) => {
        try {
            const s3 = new S3({
                accessKeyId: process.env.AWS_ACCESS_KEY,
                secretAccessKey: process.env.AWS_SECRET_KEY,
            })

            const images: any[] = [];

            const uploadPromises = files.map(async (file) => {
                const filename = file.originalname
                const params = {
                    Bucket: `${process.env.AWS_S3_BUCKET_NAME}/book`,
                    Key: filename,
                    Body: file.buffer
                }
                const uploadResponce = await s3.upload(params).promise();

                images.push({
                    Bucket: uploadResponce.Bucket,
                    Key: uploadResponce.Key,
                    Location: uploadResponce.Location,
                })
                if (images?.length === files.length) resolve(images);
            })

            Promise.all(uploadPromises).then(() => resolve(images)).catch(reject)

        } catch(error){
            reject(error)
        }
    })
}