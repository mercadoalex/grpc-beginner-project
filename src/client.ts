import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

// Load the protobuf
const PROTO_PATH = __dirname + '/proto/hello.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const helloProto = (grpc.loadPackageDefinition(packageDefinition) as any).hello;

// Use the correct port (update if your server uses a different one)
const PORT = 50052;

// Create a client instance
const client = new helloProto.Greeter(
    `localhost:${PORT}`,
    grpc.credentials.createInsecure()
);

// Get the name from command line arguments or default to 'World'
const name = process.argv[2] || 'World';

// Create a request message
const request = { name };

// Make a call to the server
client.sayHello(request, (error: grpc.ServiceError | null, response: { message: string }) => {
    if (error) {
        console.error('Error:', error);
    } else {
        console.log('Greeting:', response.message);
    }
});