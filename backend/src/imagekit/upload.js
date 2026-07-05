const imagekit = require('../config/imagekit.config');

const uploadToImageKit = async (file, fileName) => {
  try {
    const result = await imagekit.upload({
      file: file.buffer,
      fileName: `${Date.now()}-${fileName}`,
      folder: '/employee-task-management'
    });

    return {
      url: result.url,
      fileId: result.fileId
    };
  } catch (error) {
    throw new Error('File upload failed');
  }
};

const deleteFromImageKit = async (fileId) => {
  try {
    await imagekit.deleteFile(fileId);
  } catch (error) {
    console.error('ImageKit delete failed:', error.message);
  }
};

module.exports = { uploadToImageKit, deleteFromImageKit };
