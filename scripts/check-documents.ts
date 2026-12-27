/**
 * Checks every operation against AniList's live schema, both as sent by default
 * and with a `select` that asks for every field with each kind of argument.
 */
import {
	buildClientSchema,
	type GraphQLOutputType,
	type GraphQLSchema,
	getIntrospectionQuery,
	getNamedType,
	getNullableType,
	type IntrospectionQuery,
	isEnumType,
	isLeafType,
	isListType,
	isUnionType,
	parse,
	validate,
} from "graphql";
import { AniListConnection, AniListOperations } from "../src";
import type { AniListDocument } from "../src/client/document";

type Select = { [key: string]: true | Select | unknown };

/** Every field of a type, two levels deep. */
function selectAll(output: GraphQLOutputType, depth = 2): Select {
	const type = getNamedType(output);
	if (isUnionType(type)) {
		const members = type
			.getTypes()
			.map((member) => [member.name, selectAll(member, depth)]);
		return { __typename: true, $on: Object.fromEntries(members) };
	}
	if (!("getFields" in type)) return {};
	const select: Select = { __typename: true };
	for (const field of Object.values(type.getFields())) {
		const isLeaf = isLeafType(getNamedType(field.type));
		if (!isLeaf && depth === 1) continue;
		const args: Record<string, unknown> = {};
		for (const arg of "args" in field ? field.args : []) {
			const named = getNamedType(arg.type);
			let value: unknown = named.name === "Boolean" ? true : 1;
			if (isEnumType(named)) value = named.getValues()[0]?.name;
			const isList = isListType(getNullableType(arg.type));
			args[arg.name] = isList ? [value] : value;
		}
		const nested = isLeaf
			? {}
			: selectAll(field.type as GraphQLOutputType, depth - 1);
		const hasArgs = Object.keys(args).length > 0;
		if (hasArgs) select[field.name] = { ...nested, $args: args };
		else select[field.name] = isLeaf ? true : nested;
	}
	return select;
}

function selectionFor(
	document: string,
	schema: GraphQLSchema,
): Select | undefined {
	const [operation] = parse(document).definitions;
	if (operation?.kind !== "OperationDefinition") return undefined;
	const root = operation.selectionSet.selections.at(-1);
	if (root?.kind !== "Field" || !root.selectionSet) return undefined;
	const name = root.name.value;
	const rootType = schema.getRootType(operation.operation);
	const field = rootType?.getFields()[name];
	if (!field) return undefined;
	if (name !== "Page") return { [name]: selectAll(field.type) };

	const list = root.selectionSet.selections[1];
	const page = getNamedType(field.type);
	if (list?.kind !== "Field" || !("getFields" in page)) return undefined;
	const { pageInfo, [list.name.value]: items } = page.getFields();
	if (!pageInfo || !items) return undefined;
	return {
		Page: {
			pageInfo: selectAll(pageInfo.type as GraphQLOutputType),
			[list.name.value]: selectAll(items.type as GraphQLOutputType),
		},
	};
}

const schema = buildClientSchema(
	await new AniListConnection().request<IntrospectionQuery>(
		getIntrospectionQuery(),
	),
);
let checked = 0;
let invalid = 0;
for (const [name, operation] of Object.entries(AniListOperations)) {
	const document = operation as AniListDocument<unknown, unknown>;
	const select = selectionFor(document.toString(), schema);
	for (const text of [
		document.toString(),
		...(select ? [document.select(select)] : []),
	]) {
		checked++;
		// Members of a union may not give one name two types, which only comes up
		// when every member is asked for everything.
		const errors = validate(schema, parse(text)).filter(
			({ message }) => !message.includes("return conflicting types"),
		);
		if (errors.length === 0) continue;
		invalid++;
		console.error(`${name}:`);
		for (const { message } of errors) console.error(`  - ${message}`);
	}
}
console.log(`Checked ${checked} documents: ${invalid} invalid.`);
if (invalid > 0) process.exit(1);
