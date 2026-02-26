import * as runtime from "react/jsx-runtime";

/**
 * Compiles a Velite MDX code string into a usable React component.
 *
 * Velite's `s.mdx()` schema produces a compiled code string. This function
 * converts that string into a renderable React component using the JSX runtime.
 */
function useMDXComponent(code: string) {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
}

interface MDXContentProps {
  code: string;
}

/** Renders compiled MDX content with Tailwind typography styles. */
export function MDXContent({ code }: MDXContentProps) {
  const Component = useMDXComponent(code);
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none">
      <Component />
    </div>
  );
}
