import { AnimeService } from "../services/animeService";
import { CharacterService } from "../services/characterService";
import { GraphQLService } from "../services/graphqlService";
import { MangaService } from "../services/mangaService";
import { MediaListService } from "../services/mediaListService";
import { MediaService } from "../services/mediaService";
import { SocialService } from "../services/socialService";
import { StaffService } from "../services/staffService";
import { StudioService } from "../services/studioService";
import { UserService } from "../services/userService";
import { AniListConnection } from "./AniListConnection";
import type { AniListToken } from "./config";

/** An AniList client with every service. */
export class AniList extends AniListConnection {
	readonly anime = new AnimeService(this);
	readonly character = new CharacterService(this);
	readonly graphql = new GraphQLService(this);
	readonly manga = new MangaService(this);
	readonly media = new MediaService(this);
	readonly mediaList = new MediaListService(this);
	readonly social = new SocialService(this);
	readonly staff = new StaffService(this);
	readonly studio = new StudioService(this);
	readonly user = new UserService(this);

	/**
	 * A client that acts for one user. Shares its connection with this one, so
	 * disposing either disposes both.
	 */
	withToken(token: AniListToken): AniList {
		return new AniList(...this.argsForToken(token));
	}
}
