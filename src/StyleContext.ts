import { createContext, useContext } from "react";
import type { HeaderLevels } from "./components/Elements/types";
export type StyleClasses =
    // HEADER
    | "header"
    | `header_${HeaderLevels}`
    /**
     *  The hover icon for header
     */
    | "header_icon"
    // INTERACTIVE
    | "anchor"
    | "button"
    // TEXT
    | "bold"
    | "italic"
    | "span"
    | "striked"
    | "paragraph"
    | "code"
    | "preformatted"
    | "blockquote"
    | "horizontal_line"
    | "image"

    // LIST
    | "list"
    | `${"un" | ""}ordered_list`
    | "list_item"

    // TABLE
    | "table"
    | "table_head"
    | "table_head_cell"
    | "table_body"
    | "table_row"
    | "table_data";
export type StyleClassesMap = Partial<{
    [K in StyleClasses]: string;
}>;

export const StyleContext: React.Context<StyleClassesMap> =
    createContext<StyleClassesMap>({});

export function useStyles(): StyleClassesMap {
    return useContext(StyleContext);
}
