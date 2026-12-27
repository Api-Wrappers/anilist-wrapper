import { isPlainObject } from "@api-wrappers/api-core";

const NAME = /^[_A-Za-z][_0-9A-Za-z]*$/;

/** Prints `{ id: true, title: { romaji: true } }` as `{id title{romaji}}`. */
export function printSelection(select: unknown, path: string): string {
	if (!isPlainObject(select)) {
		throw new TypeError(`${path} must be an object of fields to select.`);
	}
	const { $args: _args, $on: members, ...fields } = select;
	const parts = Object.entries(fields).flatMap(([name, value]) =>
		value === undefined || value === null
			? []
			: [printField(name, value, `${path}.${name}`)],
	);
	if (members !== undefined) parts.push(...printMembers(members, path));
	if (parts.length === 0) {
		throw new TypeError(`${path} must select at least one field.`);
	}
	return `{${parts.join(" ")}}`;
}

function printField(name: string, value: unknown, path: string): string {
	assertName(name, path);
	if (value === true) return name;
	if (!isPlainObject(value)) {
		throw new TypeError(`${path} must be true or an object of fields.`);
	}
	const args = printArgs(value.$args, path);
	const isOnlyArgs = Object.keys(value).every((key) => key === "$args");
	return args && isOnlyArgs
		? `${name}${args}`
		: `${name}${args}${printSelection(value, path)}`;
}

function printMembers(members: unknown, path: string): string[] {
	if (!isPlainObject(members)) {
		throw new TypeError(`${path}.$on must be an object of type names.`);
	}
	return Object.entries(members).flatMap(([type, select]) => {
		if (select === undefined || select === null) return [];
		assertName(type, `${path}.$on`);
		return [`... on ${type}${printSelection(select, `${path}.$on.${type}`)}`];
	});
}

function printArgs(args: unknown, path: string): string {
	if (args === undefined) return "";
	if (!isPlainObject(args)) {
		throw new TypeError(`${path}.$args must be an object.`);
	}
	const parts = Object.entries(args).flatMap(([name, value]) => {
		if (value === undefined) return [];
		assertName(name, `${path}.$args`);
		return [`${name}:${printValue(value, `${path}.$args.${name}`)}`];
	});
	return parts.length === 0 ? "" : `(${parts.join(" ")})`;
}

/** Strings are enum values: no nested AniList field takes a String argument. */
function printValue(value: unknown, path: string): string {
	if (Array.isArray(value)) {
		return `[${value.map((item) => printValue(item, path)).join(" ")}]`;
	}
	const isLiteral =
		value === null ||
		typeof value === "boolean" ||
		Number.isFinite(value) ||
		(typeof value === "string" && NAME.test(value));
	if (!isLiteral) throw new TypeError(`${path} is not a valid argument.`);
	return String(value);
}

function assertName(name: string, path: string): void {
	if (!NAME.test(name)) {
		throw new TypeError(`"${name}" in ${path} is not a valid GraphQL name.`);
	}
}
