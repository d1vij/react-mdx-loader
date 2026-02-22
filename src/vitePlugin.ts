import mdx, { type Options as MDXOptions } from "@mdx-js/rollup";
import type { Plugin, UserConfig } from "vite";

type MDXLoaderPluginOptions = {
    mdxPluginOptions?: MDXOptions;
};
/**
 * Vite plugin to support MDX conversion.
 * Users wont have to explicitly setup their vite config
 */
export function MDXLoaderPlugin({
    mdxPluginOptions,
}: MDXLoaderPluginOptions): Plugin {
    return {
        name: "react-mdx-loader-plugin",
        enforce: "pre",
        config(c): UserConfig {
            return {
                ...c,
                plugins: [mdx(mdxPluginOptions)],
            };
        },
    };
}
