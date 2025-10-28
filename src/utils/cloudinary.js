import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    // upload the file on cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    // file has been uploaded successfully
    console.log("log> file is uploaded on cloudinary");
    console.log("log> URL:", response.url);
    console.log("log> response:-");
    console.log(response);
    fs.unlinkSync(localFilePath); // remove the locally saved temporary file synchronously as the upload operation succeeded
    return response;
  } catch (error) {
    console.log("log> uploadOnCloudinary FAILED!!!");
    console.log("log> Error:");
    console.log(error);
    fs.unlinkSync(localFilePath); // remove the locally saved temporary file synchronously as the upload operation got failed
    return null;
  }
};

export { uploadOnCloudinary };

/*
// Uploader snippit:
cloudinary.v2.uploader.upload(
  "https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg",
  { public_id: "shoes" },
  function (error, result) {
    console.log(result);
  }
);
*/
