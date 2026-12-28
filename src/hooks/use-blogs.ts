import { useTranslation } from 'react-i18next'

import blogPosts from '@/assets/data/blogs.json'
import germanSections from '@/assets/data/blogs-de.json'
import { Blog, Callout, Heading, Image, Intro, SectionItem } from '@/components/blog/blog'
import useImage from '@/hooks/use-image'

type BlogData = (typeof blogPosts)[number]

type SectionText = { title?: string; content?: string; caption?: string }

/** German section texts by blog slug, then by section id. */
const sectionsDe: Partial<Record<string, Partial<Record<string, SectionText>>>> = germanSections

type UseBlogsProps = {
  filter: (blog: Blog) => boolean
}

const mapBlog = (
  blog: BlogData,
  imageSrc: (filename?: string) => string,
  isGerman: boolean,
): Blog => {
  const { sections, image, ...rest } = blog
  const translations = isGerman ? sectionsDe[blog.slug] : undefined

  const mappedSections = sections
    // Sections without a translation keep their Hungarian text
    .map((section) => ({ ...section, ...translations?.[section.id] }))
    .map((section) => {
      switch (section.type) {
        case 'callout':
          return {
            type: section.type,
            title: section.title,
            content: section.content,
          } as Callout
        case 'heading':
          return {
            type: section.type,
            title: section.title,
            content: section.content,
          } as Heading
        case 'image':
          return {
            type: section.type,
            image: imageSrc(section.image),
            caption: section.caption,
          } as Image
        case 'intro':
          return {
            type: section.type,
            content: section.content,
          } as Intro
        default:
          return null
      }
    })
    .filter((section): section is SectionItem => section !== null)

  return {
    ...rest,
    image: imageSrc(image),
    sections: mappedSections,
  }
}

const useBlogs = ({ filter }: UseBlogsProps): Blog[] => {
  const { imageSrc } = useImage()
  const { i18n } = useTranslation()
  const isGerman = i18n.language === 'de'

  return blogPosts.map((blog) => mapBlog(blog, imageSrc, isGerman)).filter((blog) => filter(blog))
}

export default useBlogs
