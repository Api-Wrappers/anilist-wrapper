import {
	GetStaffByIdDocument,
	type GetStaffByIdSelect,
	StaffBirthdayTodayDocument,
	type StaffBirthdayTodaySelect,
	ToggleFavoriteStaffDocument,
	type ToggleFavoriteStaffSelect,
} from "../__generated__/anilist-operations";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

/** Staff and favourites. */
export class StaffService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one staff member, with their characters and media. */
	getStaffById<TSelect extends GetStaffByIdSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetStaffByIdDocument, { id }, options);
	}

	/** Gets the staff whose birthday is today. */
	getStaffBirthdayToday<
		TSelect extends StaffBirthdayTodaySelect | undefined = undefined,
	>(page = 1, perPage = 25, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			StaffBirthdayTodayDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Adds a staff member to the signed-in user's favourites, or removes them. Needs a token. */
	toggleFavoriteStaff<
		TSelect extends ToggleFavoriteStaffSelect | undefined = undefined,
	>(staffId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(staffId, "staffId");
		return this.client.run(
			ToggleFavoriteStaffDocument,
			{ staffID: staffId },
			options,
		);
	}
}
