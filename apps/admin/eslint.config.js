import next, { layerRules } from '@naju/eslint-config/next'

const config = [
  ...next,
  {
    rules: layerRules([
      { target: './src/shared', from: ['./src/features', './src/app'] },
      { target: './src/features', from: ['./src/app'] },
    ]),
  },
]

export default config
