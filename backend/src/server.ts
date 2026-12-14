import { config } from './config/index.js';
import app from './app.js';
import { connectDb, disconnectDb } from './db.js';

async function main() {
    await connectDb();

    // Seeding data goes here

    const server = app.listen(config.port, (err?: Error) => {
        if (err) return;
        console.log(`Server running on port ${config.port}`);
    });

    // e.g. EADDRINUSE (port already taken): emitted as an event, not thrown
    server.on('error', (err) => {
        console.error('Server error:', err);
        process.exit(1);
    });

    const shutdown = (signal: string) => {
        console.log(`Received ${signal}. Closing server...`);
        server.close(async () => {
            await disconnectDb();
            console.log('Server closed. Exiting process...');
            process.exit(0);
        });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err) => {
    console.error('Failed to run server:', err);
    process.exit(1);
});