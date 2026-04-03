import { createServer } from 'vite';

async function run() {
    try {
        const server = await createServer({
            // configure as needed
            configFile: './vite.config.js'
        });
        console.log('Server created successfully');
        await server.close();
    } catch (err) {
        import('fs').then(fs => fs.writeFileSync('error.txt', err.stack || String(err)));
    }
}

run();
