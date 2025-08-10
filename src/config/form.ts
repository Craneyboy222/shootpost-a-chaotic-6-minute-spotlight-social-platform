/* Form configuration */
export const FORM_CONFIG = {
  maxUsernameLength: 50,
  maxPostContentLength: 1000,
  maxCommentLength: 500,
  validationPatterns: {
    username: /^[a-zA-Z0-9_]+$/, // Alphanumeric and underscores
    postContent: /^[\s\S]{1,1000}$/,
    commentContent: /^[\s\S]{1,500}$/
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidUsername: 'Username can only contain letters, numbers, and underscores.',
    postTooLong: 'Post content exceeds maximum length.',
    commentTooLong: 'Comment content exceeds maximum length.'
  }
};