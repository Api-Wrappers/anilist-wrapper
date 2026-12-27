/** Emits the `select` type of every object and union a caller can reach. */
import { GraphQLString, getNamedType, isLeafType, isUnionType } from "graphql";

/** Only ever selected through an operation, which sets their arguments. */
const ROOTS = ["Query", "Mutation", "Page"];

export const plugin = (schema) => {
	const argTypes = new Set();
	const reached = new Set();
	const queue = ROOTS.flatMap((name) => childTypes(schema.getType(name)));
	while (queue.length > 0) {
		const type = queue.pop();
		if (reached.has(type) || ROOTS.includes(type.name)) continue;
		reached.add(type);
		queue.push(...childTypes(type));
	}

	const output = [...reached]
		.sort((a, b) => a.name.localeCompare(b.name))
		.map((type) =>
			isUnionType(type) ? unionSelect(type) : objectSelect(type, argTypes),
		);
	return {
		prepend: [
			'import type { FieldArgs } from "../select/types";',
			`import type { ${[...argTypes].sort().join(", ")} } from "./anilist-schema";`,
		],
		content: output.join("\n\n"),
	};
};

function childTypes(type) {
	const children = isUnionType(type)
		? type.getTypes()
		: Object.values(type.getFields()).map((field) => getNamedType(field.type));
	return children.filter((child) => !isLeafType(child));
}

function objectSelect(type, argTypes) {
	const fields = Object.values(type.getFields()).map((field) => {
		const { name } = getNamedType(field.type);
		const isLeaf = isLeafType(getNamedType(field.type));
		if (field.args.length === 0) {
			return `  ${field.name}?: ${isLeaf ? "true" : `${name}Select`};`;
		}

		for (const arg of field.args) {
			// The client prints strings as enum values, which these would break.
			if (getNamedType(arg.type) === GraphQLString) {
				throw new Error(`${type.name}.${field.name}(${arg.name}) is a String.`);
			}
		}
		const args = `${type.name}${field.name[0].toUpperCase()}${field.name.slice(1)}Args`;
		argTypes.add(args);
		return isLeaf
			? `  ${field.name}?: true | { $args: FieldArgs<${args}> };`
			: `  ${field.name}?: ${name}Select & { $args?: FieldArgs<${args}> };`;
	});
	return `export interface ${type.name}Select {\n  __typename?: true;\n${fields.join("\n")}\n}`;
}

function unionSelect(type) {
	const members = type
		.getTypes()
		.map(({ name }) => `    ${name}?: ${name}Select;`);
	return `export interface ${type.name}Select {\n  __typename?: true;\n  $on?: {\n${members.join("\n")}\n  };\n}`;
}
