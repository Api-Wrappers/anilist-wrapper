import { isPlainObject } from "@api-wrappers/api-core";
import { printSelection } from "../select/print";

/** Carries an operation's types without existing at runtime. */
export interface TypedDocument<TData, TVariables> {
	readonly __apiType?: (variables: TVariables) => TData;
}

interface DocumentSource {
	/** Up to the body of the operation's root field. */
	open: string;
	/** Default fields of `Page.pageInfo`. Only for paged operations. */
	pageInfo?: string;
	/** The list a `Page` holds, with its arguments. Only for paged operations. */
	list?: string;
	/** Default fields of the root, or of the list for paged operations. */
	body?: string;
	fragments?: readonly string[];
}

/**
 * One of the wrapper's own operations. `toString()` gives the GraphQL text.
 *
 * @typeParam TRoot - The schema type holding the operation's root field.
 */
export class AniListDocument<TData, TVariables, TRoot = never>
	implements TypedDocument<TData, TVariables>
{
	declare readonly __apiType?: (variables: TVariables) => TData;
	declare readonly __root?: TRoot;
	readonly #source: DocumentSource;

	constructor(source: DocumentSource) {
		this.#source = source;
	}

	toString(): string {
		const { open, pageInfo, list, body = "", fragments = [] } = this.#source;
		const fields = list ? `{pageInfo${pageInfo} ${list}${body}}` : body;
		return `${open}${fields}}${fragments.join("")}`;
	}

	/** The same operation, returning only the fields in `select`. */
	select(select: object): string {
		const { open, list } = this.#source;
		const root = list ? "Page" : lastFieldName(open);
		const fields = onlyKey(select, root);
		return `${open}${list ? printPage(fields, list) : printSelection(fields, root)}}`;
	}
}

function printPage(page: unknown, list: string): string {
	const name = lastFieldName(list);
	if (!isPlainObject(page) || !page[name]) {
		throw new TypeError(
			`select.Page must include ${name}. AniList works out pageInfo from it.`,
		);
	}
	const { pageInfo, [name]: items, ...others } = page;
	const [unknown] = Object.keys(others);
	if (unknown !== undefined) {
		throw new TypeError(
			`select.Page.${unknown} is not part of this request, only pageInfo and ${name} are.`,
		);
	}
	const info = pageInfo
		? `pageInfo${printSelection(pageInfo, "Page.pageInfo")} `
		: "";
	return `{${info}${list}${printSelection(items, `Page.${name}`)}}`;
}

function onlyKey(select: object, name: string): unknown {
	const [key, ...others] = Object.keys(select);
	if (key !== name || others.length > 0) {
		throw new TypeError(
			`select must be { ${name}: { ... } }, the shape of the result.`,
		);
	}
	return (select as Record<string, unknown>)[name];
}

/** `query X($id:Int){Media(id:$id)` and `media(sort:$sort)` both end in a field. */
function lastFieldName(text: string): string {
	return /(\w+)(?:\([^()]*\))?$/.exec(text)?.[1] ?? "";
}
