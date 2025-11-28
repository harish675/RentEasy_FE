const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Extend sourceExts to support mjs and cjs files
config.resolver.sourceExts = [
    ...config.resolver.sourceExts,
    'mjs',
    'cjs'
];

// Custom resolver to block problematic modules
const defaultResolver = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
    // Block share-modal module
    if (moduleName.includes('share-modal')) {
        return {
            type: 'empty',
        };
    }

    // Use default resolver if it exists, otherwise use context's default
    if (defaultResolver) {
        return defaultResolver(context, moduleName, platform);
    }

    // Fallback to context's default resolution
    return context.resolveRequest(context, moduleName, platform);
};

// Transformer to handle import.meta
config.transformer = {
    ...config.transformer,
    getTransformOptions: async () => ({
        transform: {
            experimentalImportSupport: false,
            inlineRequires: true,
        },
    }),
};

module.exports = config;
