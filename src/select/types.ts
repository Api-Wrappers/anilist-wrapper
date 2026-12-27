/** Arguments of a selected field. Accepts lists declared `as const`. */
export type FieldArgs<TArgs> = {
	readonly [K in keyof TArgs]: TArgs[K] extends
		| Array<infer Item>
		| null
		| undefined
		? readonly Item[] | null
		: TArgs[K];
};

/** Keys of a selection that aren't fields. */
type Directive = "$args" | "$on";

/** The part of `TSource` that `TSelect` asks for. */
export type SelectedFields<TSource, TSelect> = {
	[K in Exclude<keyof TSelect, Directive> &
		keyof TSource]: K extends "__typename"
		? NonNullable<TSource[K]>
		: SelectedField<TSource[K], NonNullable<TSelect[K]>>;
};

type SelectedField<TSource, TSelect> = [TSelect] extends [true]
	? TSource
	: TSource extends ReadonlyArray<infer Item>
		? Array<SelectedField<Item, TSelect>>
		: TSource extends object
			? SelectedObject<TSource, TSelect>
			: TSource;

type SelectedObject<TSource, TSelect> = TSelect extends { $on?: infer TOn }
	? TSource extends { __typename?: infer TName }
		? SelectedFields<TSource, TSelect & MemberSelect<TOn, TName>>
		: never
	: SelectedFields<TSource, TSelect>;

type MemberSelect<TOn, TName> = TName extends keyof NonNullable<TOn>
	? NonNullable<NonNullable<TOn>[TName]>
	: unknown;
