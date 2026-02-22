import type { MDXProps } from "mdx/types";
import Elements from "./Elements";
import type { JSX } from "./Elements/types";

type MDXSourceComponent = React.ComponentType<MDXProps>;
type MDXFromComponentProps = {
    SourceComponent: MDXSourceComponent;
};

export function MDXFromComponent({
    SourceComponent,
}: MDXFromComponentProps): JSX {
    return <SourceComponent components={Elements} />;
}
