import { defineConfig } from 'unocss'
// import presetRemToPx from '@unocss/preset-rem-to-px'
import presetMini from '@unocss/preset-mini'

export default defineConfig({
  presets: [
    presetMini({
      preflight: false
    }),
    // presetRemToPx({
    //   baseFontSize: 4,
    // }),
  ],
})