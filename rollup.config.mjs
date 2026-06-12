// rollup.config.mjs
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import postcss from 'rollup-plugin-postcss';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import preserveDirectives from 'rollup-plugin-preserve-directives';
import autoprefixer from 'autoprefixer';

export default {
  input: 'src/index.ts',
  
  output: [
    {
      dir: 'dist',
      format: 'esm',
      entryFileNames: 'index.esm.js',
      preserveModules: false,
      sourcemap: true,
    },
    {
      dir: 'dist',
      format: 'cjs',
      entryFileNames: 'index.cjs.js',
      preserveModules: false,
      sourcemap: true,
    },
  ],
  
  plugins: [
    peerDepsExternal(),
    resolve(),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.build.json',
      declaration: false,
      declarationDir: undefined,
    }),
    postcss({
      modules: {
        generateScopedName: '[name]__[local]___[hash:base64:5]',
      },
      extract: 'style.css',
      minimize: true,
      plugins: [autoprefixer()],
      use: ['sass'],
    }),
    preserveDirectives(),
  ],
  
  external: ['react', 'react-dom', 'react/jsx-runtime'],
};