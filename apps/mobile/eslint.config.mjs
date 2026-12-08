import expo, { layerRules } from '@naju/eslint-config/expo'

const config = [
  ...expo,
  {
    rules: layerRules([
      { target: './src/shared', from: ['./src/features', './src/app'] },
      { target: './src/features', from: ['./src/app'] },
    ]),
  },
]

export default config
