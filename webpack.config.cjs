const path = require("path");
const webpack = require("webpack");
const TerserPlugin = require("terser-webpack-plugin");

let libJs = {
    optimization: {
        splitChunks: false,
    },
    module: {
        parser: {
            javascript: {
                dynamicImportMode: 'eager'
            }
        },
        rules: [
            {
                test: /.c?js$/,
                include: [
                    path.resolve('src'),
                ],
                loader: 'babel-loader',
                options: {
                    configFile: path.resolve('babel.config.cjs')
                },
            },
            {
                test: /.ts$/,
                include: [
                    path.resolve('src'),
                    path.resolve('node_modules/@kizmann/pico-js'),
                ],
                loader: 'babel-loader',
                options: {
                    configFile: path.resolve('babel.config.cjs')
                },
            }
        ],
    },
    externals: {
        //
    },
    plugins: []
};


module.exports = function (env, argv) {

    libJs.mode = argv.mode;

    if ( argv.mode === 'development' ) {
        libJs.devtool = 'eval-source-map';
    }

    if ( argv.mode === 'production' ) {
        libJs.devtool = 'source-map';
    }

    /**
     * @const __dirname
     */

    let browserJsBundle = Object.assign({

        entry: ["./src/index.browser.ts"],

        output: {
            filename: "pico-js.browser.js",
            path: path.resolve(__dirname, "dist"),
            libraryTarget: 'window'
        },

    }, libJs);

    // A real ES module, so it can be imported in Node and straight from a CDN
    // in the browser; the browser bundle above keeps the global `pi`.
    let moduleJsBundle = Object.assign({

        entry: ["./src/index.esm.ts"],

        experiments: {
            outputModule: true,
        },

        output: {
            filename: "pico-js.esm.js",
            path: path.resolve(__dirname, "dist"),
            library: {
                type: 'module',
            },
        },

    }, libJs);

    // UMD for require(), AMD and plain script tags. Until 2.1 this was what
    // pico-js.esm.js contained; globalThis instead of self lets it load in Node.
    let umdJsBundle = Object.assign({

        entry: ["./src/index.esm.ts"],

        output: {
            filename: "pico-js.umd.cjs",
            path: path.resolve(__dirname, "dist"),
            globalObject: 'globalThis',
            library: {
                name: 'pi', type: 'umd',
            },
        },

    }, libJs);

    let loaderOptions = new webpack.LoaderOptionsPlugin({
        minimize: true
    });

    if ( argv.mode === 'development' ) {
        return [
            browserJsBundle, moduleJsBundle, umdJsBundle,
        ];
    }

    // The bundles share the plugin list of libJs, so one push covers all.
    libJs.plugins.push(loaderOptions);

    let terserOptions = {
        mangle: true
    };

    let terser = new TerserPlugin({
        terserOptions, extractComments: false,
    });

    let optimization = {
        minimize: true, minimizer: []
    };

    optimization.minimizer.push(terser);

    browserJsBundle.optimization = optimization;
    moduleJsBundle.optimization = optimization;
    umdJsBundle.optimization = optimization;

    return [
        browserJsBundle, moduleJsBundle, umdJsBundle,
    ];
}