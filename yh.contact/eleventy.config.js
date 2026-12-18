import shared from '../shared/eleventy.js'

export default function (eleventyConfig) {
  return shared(eleventyConfig, ['css', 'js', 'data'])
}
