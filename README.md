# gRPC Beginner Project

Welcome to the gRPC Beginner Project! This project is designed to help you understand the basics of gRPC, a high-performance, open-source universal RPC framework. In this README, you will find an overview of the gRPC protocol, how to set up the project, and instructions on running the server and client.

## What is gRPC?

gRPC (gRPC Remote Procedure Calls) is a modern open-source framework that allows you to build efficient and scalable APIs. It uses HTTP/2 for transport, Protocol Buffers as the interface description language, and provides features such as authentication, load balancing, and more.

### Key Concepts

- **Protocol Buffers**: A language-agnostic binary serialization format used to define the structure of the data exchanged between the client and server.
- **Service**: A collection of methods that can be called remotely. Each method can take a request message and return a response message.
- **Client**: The application that makes requests to the server.
- **Server**: The application that provides the service and handles incoming requests.

## Project Structure

The project is organized as follows:

```
grpc-beginner-project
├── src
│   ├── server.ts        # Sets up the gRPC server
│   ├── client.ts        # Creates a gRPC client
│   └── proto
│       └── hello.proto  # Defines the gRPC service and messages
├── package.json         # npm configuration file
├── tsconfig.json        # TypeScript configuration file
└── README.md            # Project documentation
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (version 12 or higher)
- npm (Node package manager)
- TypeScript (you can install it globally using `npm install -g typescript`)

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/grpc-beginner-project.git
   cd grpc-beginner-project
   ```

2. Install the dependencies:

   ```
   npm install
   ```

### Running the Project

1. Start the gRPC server:

   ```
   npm run start:server
   ```

2. In a new terminal, run the gRPC client:

   ```
   npm run start:client
   ```

### Example Usage

Once the server is running, the client will send a request to the server, and you should see the response in the terminal. This demonstrates how the client and server communicate using gRPC.

## Conclusion

This project serves as a basic introduction to gRPC. You can expand upon it by adding more services, methods, and exploring advanced features of gRPC. Happy coding!

## Some Common Problems with REST APIs

- **Streaming is difficult:**  
  Handling real-time data streams (like video or continuous updates) is hard or nearly impossible in some languages with REST.

- **No bi-directional streaming:**  
  REST does not support two-way (client and server) streaming in a single connection.

- **Difficult to model certain operations:**  
  Actions like "restart the machine" or "cancel a job" don’t fit naturally into REST’s resource-oriented model.

- **Inefficient data transfer:**  
  REST uses text-based formats (like JSON or XML), which are less efficient than binary formats for network transmission.

- **Internal APIs often aren’t truly RESTful:**  
  Many internal services just use HTTP endpoints without following REST principles.

- **Fetching many resources is hard:**  
  REST makes it difficult to get many different resources in a single request (GraphQL solves this).

- **No formal, machine-readable contract:**  
  REST lacks a built-in, strongly-typed contract (like Protocol Buffers in gRPC), making automated client generation harder.

- **Client libraries require manual work:**  
  Without a formal contract, writing and maintaining client libraries for REST APIs often requires human effort.


  ## My Article
    https://medium.com/@alexmarket/the-basics-of-grpc-aad728e63bab
    