import { readdirSync, readFileSync } from 'node:fs'

const shared = (path) => new URL(path, import.meta.url)

export default function (eleventyConfig, passthrough) {
  eleventyConfig.setNunjucksEnvironmentOptions({
    trimBlocks: true,
    lstripBlocks: true,
  })

  eleventyConfig.ignores.add('dist/**')

  for (const path of passthrough) {
    eleventyConfig.addPassthroughCopy(path)
  }
  eleventyConfig.addPassthroughCopy({ '../shared/css': 'css', '../shared/js': 'js', '../shared/img': 'img' })

  eleventyConfig.addTemplate('404.njk', readFileSync(shared('./404.njk'), 'utf8'))
  eleventyConfig.addGlobalData(
    'headerImages',
    readdirSync(shared('./img/header')).filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name)).sort(),
  )

  return {
    dir: {
      input: '.',
      output: 'dist',
      includes: '../shared/_includes',
      data: '_data',
    },
    templateFormats: ['njk'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  }
}
