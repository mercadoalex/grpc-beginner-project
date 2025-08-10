import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

// Load the protobuf
const PROTO_PATH = __dirname + '/proto/hello.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const grpcObject = grpc.loadPackageDefinition(packageDefinition) as any;
const helloProto = grpcObject.hello;

// Implement the sayHello RPC method
const sayHello = (
    call: grpc.ServerUnaryCall<{ name: string }, { message: string }>,
    callback: grpc.sendUnaryData<{ message: string }>
) => {
    const response = { message: `Hello, ${call.request.name}` };
    callback(null, response);
};

// Start the gRPC server
const server = new grpc.Server();
server.addService(helloProto.Greeter.service, { sayHello });

// Specify the port to listen on
let PORT = 50051;

function startServer(port: number) {
    server.bindAsync(`0.0.0.0:${port}`, grpc.ServerCredentials.createInsecure(), (error, boundPort) => {
        if (error) {
            // Check error message for EADDRINUSE
            if ((error as any)?.code === 'EADDRINUSE' || error.message.includes('EADDRINUSE')) {
                const nextPort = port + 1;
                console.warn(`Port ${port} in use, trying ${nextPort}...`);
                startServer(nextPort);
            } else {
                console.error(`Error binding server: ${error}`);
            }
            return;
        }
        console.log(`Server running at http://localhost:${boundPort}`);
        server.start();
    });
}

startServer(PORT);