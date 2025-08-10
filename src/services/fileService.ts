import AWS from 'aws-sdk';
import { Request } from 'express';

class FileService {
  private static instance: FileService;
  private s3: AWS.S3;

  private constructor() {
    this.s3 = new AWS.S3();
  }

  public static getInstance(): FileService {
    if (!FileService.instance) {
      FileService.instance = new FileService();
    }
    return FileService.instance;
  }

  public async uploadFile(req: Request, bucketName: string): Promise<AWS.S3.ManagedUpload.SendData> {
    const params = {
      Bucket: bucketName,
      Key: req.file.originalname,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
    };
    return await this.s3.upload(params).promise();
  }
}

export default FileService.getInstance();