export function RichTextImage(props: {
  src: string
  alt?: string
  width?: number
  height?: number
  caption?: string
}) {
  return (
    <figure className="relative flex flex-col gap-2">
      <img alt={props.caption ?? "Image alt"} {...props} />
      {props.caption ? (
        <figcaption className="m-0 text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
          {props.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
