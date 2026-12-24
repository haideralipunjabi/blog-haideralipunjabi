import js from '@eslint/js'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import jsxA11y from 'eslint-plugin-jsx-a11y'

const config = [
  { ignores: ['node_modules/', '.next/', '.contentlayer/', '.yarn/', 'out/', 'public/'] },
  js.configs.recommended,
  ...tsPlugin.configs['flat/recommended'],
  ...nextCoreWebVitals,
  // eslint-config-next already registers the jsx-a11y plugin, so only add its rules
  { rules: jsxA11y.flatConfigs.recommended.rules },
  prettierRecommended,
  {
    rules: {
      'react/react-in-jsx-scope': 'off',
      'jsx-a11y/anchor-is-valid': [
        'error',
        {
          components: ['Link'],
          specialLink: ['hrefLeft', 'hrefRight'],
          aspects: ['invalidHref', 'preferButton'],
        },
      ],
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
    },
  },
]

export default config
