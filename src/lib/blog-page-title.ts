const SITE_SUFFIX = ' | szellozoszuro.hu'
const MAX_TITLE_LENGTH = 60

/** Leaves the site name off when it would push the title past what Google displays. */
const blogPageTitle = (title: string): string => {
  const fullTitle = `${title}${SITE_SUFFIX}`
  return fullTitle.length <= MAX_TITLE_LENGTH ? fullTitle : title
}

export default blogPageTitle
