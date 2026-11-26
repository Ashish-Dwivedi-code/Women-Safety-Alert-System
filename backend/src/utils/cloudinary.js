import {v2 as cloudinary} from "cloudinary"
import fs from "fs";


cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET 
    });

const removeTempFile = (localFilePath) => {
    try {
        if (localFilePath && fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
    } catch (error) {
        console.log("Temporary file cleanup error:", error.message);
    }
};

const uploadOnCloudinary = async (localFilePath) => {
        try {
            if(!localFilePath) return null;

            // upload file on cloudinary
            const response = await cloudinary.uploader.upload(localFilePath, {
                resource_type : "auto"
            })
            // file has been uploaded successfully
            console.log("file is uploaded on cloudinary")
            console.log("response during uploading to cloudinary :",response)
            removeTempFile(localFilePath)
            return response;
            
        } catch (error) {
            removeTempFile(localFilePath)
            return null;
        }
    }

export { uploadOnCloudinary}