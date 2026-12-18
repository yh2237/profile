import shared from '../shared/eleventy.js'

export default function (eleventyConfig) {
  return shared(eleventyConfig, ['css', '_routes.json'])
}
