import { useLocation } from 'react-router-dom'

import { toCanonicalUrl } from '@/lib/canonical'

const useCanonical = (): string => {
  const { pathname } = useLocation()
  return toCanonicalUrl(pathname)
}

export default useCanonical
