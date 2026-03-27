module.exports = {
    apps: [
        {
            name: 'skill-engineering-web',
            cwd: './web',
            script: 'npm',
            args: 'start',
            env: {
                NODE_ENV: 'production',
                PORT: 4000,
            },
        },
        {
            name: 'skill-engineering-api',
            cwd: './server',
            script: 'dist/main.js',
            env: {
                NODE_ENV: 'production',
                PORT: 4001,
            },
        },
    ],
};
