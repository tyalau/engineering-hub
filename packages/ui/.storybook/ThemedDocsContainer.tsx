import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks'
import { useEffect, useState, type PropsWithChildren } from 'react'
import { themes } from 'storybook/theming'

// The theme decorator only toggles the `dark` class on <html>. The docs page chrome has its
// own Storybook theme, so follow that class here to keep the docs readable in dark mode.
export const ThemedDocsContainer = (props: PropsWithChildren<DocsContainerProps>) => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() => setDark(root.classList.contains('dark')))
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return <DocsContainer {...props} theme={dark ? themes.dark : themes.light} />
}
