# Umoja Community – Design Document

## 1. User Stories

1. As a user, I want to register an account so that I can access the platform.
2. As a member, I want to create communities so that people can connect.
3. As a member, I want to join communities that match my interests.
4. As a member, I want to search for communities by name so that I can find relevant groups.
5. As a member, I want to create posts so that I can share information.
6. As a member, I want to comment on posts so that I can participate in discussions.
7. As an administrator, I want to manage users so that the platform remains organized.
8. As an administrator, I want to moderate posts and comments to maintain a safe environment.

## 2. Roles

### Administrator (Admin)
- Manage registered users.
- Create, update and delete communities.
- Moderate posts and comments.
- Monitor platform activities.
- Manage inappropriate content.

### Member
- Register and manage an account.
- View and search communities.
- Join communities.
- Create posts and comments.
- Interact with other members.

## 3. Entities

### User
- id: string
- fullName: string
- email: string
- password: string
- role: string
- createdAt: Date

### Community
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### Membership
- id: string
- userId: string
- communityId: string
- joinedAt: Date

### Post
- id: string
- userId: string
- communityId: string
- content: string
- createdAt: Date

### Comment
- id: string
- postId: string
- userId: string
- content: string
- createdAt: Date

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Retrieve a community by ID |
| POST | /api/communities | Create a new community |

### Technology
- Backend: NestJS
- Language: TypeScript
- Runtime: Node.js
- Testing: Jest and HTTP requests
- Storage: In-memory for the first module