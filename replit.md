# JokeBook Application

## Overview

JokeBook is a simple web application that serves programming-related jokes in Polish. The application consists of a Node.js/Express backend API and a vanilla JavaScript frontend. Users can browse joke categories and retrieve random jokes from selected categories. The application demonstrates a basic client-server architecture with RESTful API design patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: Vanilla JavaScript with HTML5

The frontend is a single-page application (SPA) built without any frameworks, using plain HTML and JavaScript. This decision prioritizes simplicity and minimal dependencies, making the application lightweight and easy to understand.

**Key Components**:
- **UI Layer**: Simple HTML interface with buttons and input fields for user interaction
- **API Communication**: Native Fetch API for asynchronous HTTP requests to the backend
- **Dynamic Rendering**: DOM manipulation to display categories and jokes in real-time

**Design Rationale**: The vanilla JavaScript approach was chosen to minimize complexity for a simple application with limited interactive features. This avoids the overhead of bundlers, build tools, and framework dependencies.

### Backend Architecture

**Technology Stack**: Node.js with Express.js framework

The backend follows a simple REST API pattern serving as both the API server and static file host.

**Key Components**:
- **Web Server**: Express.js handles HTTP requests and serves static HTML files
- **In-Memory Data Storage**: Jokes are stored in JavaScript objects/arrays directly in the application code
- **CORS Middleware**: Enabled for cross-origin requests, supporting flexible deployment scenarios
- **JSON Middleware**: Express JSON parser for handling request/response bodies

**API Endpoints**:
- `GET /jokebook/categories` - Returns list of available joke categories
- `GET /jokebook/joke/:category` - Returns random joke from specified category (implementation incomplete in provided code)

**Design Rationale**: Express.js was selected for its simplicity, extensive middleware ecosystem, and minimal configuration requirements. The in-memory data storage approach is suitable for a small dataset that doesn't require persistence, avoiding the complexity of database setup while maintaining fast read performance.

**Alternatives Considered**: A database solution (e.g., MongoDB, PostgreSQL) could provide data persistence and scalability, but adds unnecessary complexity for the current use case with static joke content.

**Pros**:
- Simple deployment with no database dependencies
- Fast data access with in-memory storage
- Minimal configuration and setup required

**Cons**:
- Data is lost on server restart
- Not suitable for dynamic content or user-generated jokes
- Limited scalability for large datasets

### Data Structure

**Joke Categories**: Stored as a simple array (`['funnyJoke', 'lameJoke']`)

**Joke Storage**: Object-based storage where each category maps to an array of joke objects containing `joke` and `response` properties.

```javascript
{
  funnyJoke: [{joke: "...", response: "..."}],
  lameJoke: [{joke: "...", response: "..."}]
}
```

**Design Rationale**: This structure allows O(1) category lookup and simple random selection from category arrays. The flat structure matches the simple requirements without over-engineering.

## External Dependencies

### NPM Packages

**express (^4.21.0)**: Web application framework for Node.js
- **Purpose**: HTTP server, routing, and middleware support
- **Usage**: Core backend framework handling all HTTP requests

**cors (^2.8.5)**: Cross-Origin Resource Sharing middleware
- **Purpose**: Enable CORS to allow frontend-backend communication across different origins
- **Usage**: Applied as Express middleware to handle preflight requests and CORS headers

**@types/node (^18.0.6)**: TypeScript type definitions for Node.js
- **Purpose**: Provides IDE autocomplete and type checking support (even in JavaScript projects)
- **Usage**: Development dependency for improved developer experience

### Runtime Dependencies

**Node.js**: JavaScript runtime environment (no specific version constraint defined)
- **Purpose**: Server-side JavaScript execution
- **Recommendation**: Should specify Node.js version for consistency (e.g., ">=14.0.0")

### No External Services

The application currently operates standalone without external API integrations, cloud services, or third-party data sources. All joke content is hardcoded within the application.