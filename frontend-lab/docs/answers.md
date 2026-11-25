# Styling Systems — Short Answers

## When should you use Grid versus Flexbox?

Use Flexbox for one-dimensional layouts such as navigation bars, toolbars, and button groups. Use Grid for two-dimensional layouts such as card galleries, dashboards, and page regions. They can also be composed together.

## Two pros of utility-first CSS

- It keeps styling close to the markup and makes responsive states easy to see.
- Tailwind generates only utilities that the project uses, helping keep the shipped CSS small and the spacing and colour scale consistent.

## Two cons of utility-first CSS

- Markup can become dense and difficult to read when many utilities are composed together.
- Teams need to learn the framework's utility vocabulary and establish component extraction conventions.

## Why are design tokens better than hard-coded colours?

Tokens give the interface a shared semantic contract: components reference names such as `--primary` instead of raw hex values. Changing a token updates every matching UI element, and the same token name can have separate light and dark values.
