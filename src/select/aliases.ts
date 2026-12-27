import type {
	Character,
	Media,
	MediaList,
	MediaListCollection,
	Staff,
	Studio,
	User,
} from "../__generated__/anilist-schema";
import type { SelectedFields } from "./types";

/** The result of a selection you keep in a variable, as `SelectedMedia<typeof FIELDS>`. */
export type SelectedMedia<TSelect> = SelectedFields<Media, TSelect>;
export type SelectedCharacter<TSelect> = SelectedFields<Character, TSelect>;
export type SelectedStaff<TSelect> = SelectedFields<Staff, TSelect>;
export type SelectedStudio<TSelect> = SelectedFields<Studio, TSelect>;
export type SelectedUser<TSelect> = SelectedFields<User, TSelect>;
export type SelectedMediaList<TSelect> = SelectedFields<MediaList, TSelect>;
export type SelectedMediaListCollection<TSelect> = SelectedFields<
	MediaListCollection,
	TSelect
>;
