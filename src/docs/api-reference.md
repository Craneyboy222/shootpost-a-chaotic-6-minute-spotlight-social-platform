# API Reference

This document provides a detailed reference for the API endpoints available in the Enterprise Application.

## Endpoints

### GET /posts
- **Description**: Retrieve the current spotlight post.
- **Responses**:
  - 200: JSON object containing the spotlight post
  - 500: Error object detailing the internal server error

### POST /posts
- **Description**: Create a new post.
- **Request Body**:
  - **user_id**: Integer - ID of the user creating the post
  - **content**: String - The content of the post
- **Responses**:
  - 201: Confirmation of post creation
  - 400: Error object detailing invalid input
  - 500: Error object detailing internal server error

### GET /users/{id}
- **Description**: Retrieve a specific user's profile.
- **Parameters**:
  - **id**: Integer - The ID of the user
- **Responses**:
  - 200: JSON object containing user profile data
  - 404: Error object detailing user not found
  - 500: Error object detailing internal server error

### POST /users/{id}/decorate
- **Description**: Add a decoration to a user's profile.
- **Parameters**:
  - **id**: Integer - The ID of the user
- **Request Body**:
  - **decoration**: String - The decoration content
- **Responses**:
  - 200: Confirmation of decoration addition
  - 400: Error object detailing invalid input
  - 500: Error object detailing internal server error

### POST /posts/{id}/comments
- **Description**: Add a comment to a specific post.
- **Parameters**:
  - **id**: Integer - The ID of the post
- **Request Body**:
  - **user_id**: Integer - The ID of the user adding the comment
  - **content**: String - The content of the comment
- **Responses**:
  - 201: Confirmation of comment addition
  - 400: Error object detailing invalid input
  - 500: Error object detailing internal server error

### GET /search?q={query}
- **Description**: Search for users or posts.
- **Parameters**:
  - **q**: String - Search query
- **Responses**:
  - 200: JSON array of search results
  - 400: Error object detailing invalid input
  - 500: Error object detailing internal server error

### GET /explore
- **Description**: Randomly explore posts and users.
- **Responses**:
  - 200: JSON array of random posts and users
  - 500: Error object detailing internal server error

## Error Handling
- All errors are returned as JSON objects with `code` and `message` fields.
- Example:
  ```json
  {
    "code": 500,
    "message": "Internal server error"
  }
  ```

## Security Practices
- All endpoints are secured with authentication and authorization.
- Ensure tokens are valid and not expired when making requests.