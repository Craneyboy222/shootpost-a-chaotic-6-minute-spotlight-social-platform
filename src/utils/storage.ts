import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer | string) => {
  const params = { Bucket: bucket, Key: key, Body: body };
  return s3.upload(params).promise();
};

export const getFile = async (bucket: string, key: string) => {
  const params = { Bucket: bucket, Key: key };
  return s3.getObject(params).promise();
};

export const deleteFile = async (bucket: string, key: string) => {
  const params = { Bucket: bucket, Key: key };
  return s3.deleteObject(params).promise();
};