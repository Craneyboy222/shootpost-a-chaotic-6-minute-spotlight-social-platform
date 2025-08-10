# API Endpoints Documentation

## Endpoints

### GET /posts
- **Description**: Retrieve current spotlight post.
- **Responses**:
  - 200: Success
  - 500: Internal server error

### POST /posts
- **Description**: Create a new post.
- **Request Body**:
  - user_id: integer
  - content: string
- **Responses**:
  - 201: Post created
  - 400: Invalid input
  - 500: Internal server error

### GET /users/{id}
- **Description**: Retrieve user profile.
- **Parameters**:
  - id: integer (required)
- **Responses**:
  - 200: Success
  - 404: User not found
  - 500: Internal server error

### POST /users/{id}/decorate
- **Description**: Add decoration to user profile.
- **Parameters**:
  - id: integer (required)
- **Request Body**:
  - decoration: string
- **Responses**:
  - 200: Decoration added
  - 400: Invalid input
  - 500: Internal server error

### POST /posts/{id}/comments
- **Description**: Add a comment to a post.
- **Parameters**:
  - id: integer (required)
- **Request Body**:
  - user_id: integer
  - content: string
- **Responses**:
  - 201: Comment added
  - 400: Invalid input
  - 500: Internal server error

### GET /search?q={query}
- **Description**: Search for users or posts.
- **Parameters**:
  - q: string (required)
- **Responses**:
  - 200: Success
  - 400: Invalid input
  - 500: Internal server error

### GET /explore
- **Description**: Randomly explore posts and users.
- **Responses**:
  - 200: Success
  - 500: Internal server error