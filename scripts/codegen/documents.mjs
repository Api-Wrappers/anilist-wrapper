/**
 * Emits one `AniListDocument` per operation. The part a caller can replace with
 * `select` is kept apart from the operation header and its arguments, so a
 * selected request always asks the same question as the default one.
 */
import {
	getNamedType,
	Kind,
	print,
	stripIgnoredCharacters,
	visit,
} from "graphql";

const compact = (node) => stripIgnoredCharacters(print(node));
const quote = (text) => JSON.stringify(text);

export const plugin = (schema, sources) => {
	const definitions = sources.flatMap(({ document }) => document.definitions);
	const operations = definitions
		.filter(({ kind }) => kind === Kind.OPERATION_DEFINITION)
		.sort((a, b) => a.name.value.localeCompare(b.name.value));
	const fragments = new Map(
		definitions
			.filter(({ kind }) => kind === Kind.FRAGMENT_DEFINITION)
			.map((fragment) => [fragment.name.value, fragment]),
	);

	const selects = new Set();
	const output = operations.map((operation) =>
		operationSource(schema, operation, fragments, selects),
	);
	return {
		prepend: [
			'import { AniListDocument } from "../client/document";',
			'import type { Mutation, Query } from "./anilist-schema";',
			`import type { ${[...selects].sort().join(", ")} } from "./anilist-selects";`,
		],
		content: [
			...[...fragments].map(
				([name, fragment]) => `const ${name} = ${quote(compact(fragment))};`,
			),
			...output,
		].join("\n\n"),
	};
};

function operationSource(schema, operation, fragments, selects) {
	const name = operation.name.value;
	const suffix = operation.operation === "query" ? "Query" : "Mutation";
	const { selections } = operation.selectionSet;
	const root = selections.at(-1);
	const rootType = schema.getRootType(operation.operation);
	const isPage = root.name.value === "Page";

	const header = compact({
		...operation,
		selectionSet: {
			...operation.selectionSet,
			selections: [...selections.slice(0, -1), withoutSelection(root)],
		},
	}).slice(0, -1);
	const fields = [`open: ${quote(header)}`];
	let select = "never";

	if (isPage) {
		const [pageInfo, list] = root.selectionSet.selections;
		if (pageInfo.name.value !== "pageInfo" || !list) {
			throw new Error(`${name}: Page must select pageInfo, then one list.`);
		}
		const listName = list.name.value;
		const type = fieldType(schema.getType("Page"), listName);
		select = `{ Page: { pageInfo?: PageInfoSelect; ${listName}: ${type}Select } }`;
		selects.add("PageInfoSelect").add(`${type}Select`);
		fields.push(
			`pageInfo: ${quote(compact(pageInfo.selectionSet))}`,
			`list: ${quote(compact(withoutSelection(list)))}`,
			`body: ${quote(compact(list.selectionSet))}`,
		);
	} else if (root.selectionSet) {
		const type = fieldType(rootType, root.name.value);
		select = `{ ${root.name.value}: ${type}Select }`;
		selects.add(`${type}Select`);
		fields.push(`body: ${quote(compact(root.selectionSet))}`);
	}

	const used = usedFragments(root, fragments);
	if (used.size > 0) fields.push(`fragments: [${[...used].join(", ")}]`);

	const types = [`${name}${suffix}`, `${name}${suffix}Variables`];
	if (select === "never") {
		return `export const ${name}Document = /*#__PURE__*/ new AniListDocument<${types.join(", ")}>({ ${fields.join(", ")} });`;
	}
	return [
		`export type ${name}Select = ${select};`,
		`export const ${name}Document = /*#__PURE__*/ new AniListDocument<${types.join(", ")}, ${rootType.name}>({ ${fields.join(", ")} });`,
	].join("\n");
}

const withoutSelection = (field) => ({ ...field, selectionSet: undefined });

const fieldType = (type, field) =>
	getNamedType(type.getFields()[field].type).name;

function usedFragments(node, fragments, used = new Set()) {
	visit(node, {
		FragmentSpread({ name: { value } }) {
			if (used.has(value)) return;
			used.add(value);
			usedFragments(fragments.get(value), fragments, used);
		},
	});
	return used;
}
