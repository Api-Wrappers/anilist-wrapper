/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { AniListDocument } from "../client/document";
import type { Mutation, Query } from "./anilist-schema";
import type { ActivityReplySelect, ActivityUnionSelect, AiringScheduleSelect, CharacterSelect, DeletedSelect, FavouritesSelect, LikeableUnionSelect, MediaListCollectionSelect, MediaListSelect, MediaSelect, MediaTagSelect, MessageActivitySelect, NotificationUnionSelect, PageInfoSelect, ParsedMarkdownSelect, RecommendationSelect, ReviewSelect, SiteStatisticsSelect, StaffSelect, StudioSelect, TextActivitySelect, ThreadCommentSelect, ThreadSelect, UserSelect } from "./anilist-selects";
/** Activity type enum. */
export type ActivityType =
  /** A anime list update activity */
  | 'ANIME_LIST'
  /** A manga list update activity */
  | 'MANGA_LIST'
  /** Anime & Manga list update, only used in query arguments */
  | 'MEDIA_LIST'
  /** A text message activity sent to another user */
  | 'MESSAGE'
  /** A text activity */
  | 'TEXT';

/** The role the character plays in the media */
export type CharacterRole =
  /** A background character in the media */
  | 'BACKGROUND'
  /** A primary character role in the media */
  | 'MAIN'
  /** A supporting character role in the media */
  | 'SUPPORTING';

export type ExternalLinkType =
  | 'INFO'
  | 'SOCIAL'
  | 'STREAMING';

/** Date object that allows for incomplete date values (fuzzy) */
export type FuzzyDateInput = {
  /** Numeric Day (24) */
  day?: number | null | undefined;
  /** Numeric Month (3) */
  month?: number | null | undefined;
  /** Numeric Year (2017) */
  year?: number | null | undefined;
};

/** Types that can be liked */
export type LikeableType =
  | 'ACTIVITY'
  | 'ACTIVITY_REPLY'
  | 'THREAD'
  | 'THREAD_COMMENT';

/** The format the media was released in */
export type MediaFormat =
  /** Professionally published manga with more than one chapter */
  | 'MANGA'
  /** Anime movies with a theatrical release */
  | 'MOVIE'
  /** Short anime released as a music video */
  | 'MUSIC'
  /** Written books released as a series of light novels */
  | 'NOVEL'
  /** (Original Net Animation) Anime that have been originally released online or are only available through streaming services. */
  | 'ONA'
  /** Manga with just one chapter */
  | 'ONE_SHOT'
  /** (Original Video Animation) Anime that have been released directly on DVD/Blu-ray without originally going through a theatrical release or television broadcast */
  | 'OVA'
  /** Special episodes that have been included in DVD/Blu-ray releases, picture dramas, pilots, etc */
  | 'SPECIAL'
  /** Anime broadcast on television */
  | 'TV'
  /** Anime which are under 15 minutes in length and broadcast on television */
  | 'TV_SHORT';

/** Media list watching/reading status enum. */
export type MediaListStatus =
  /** Finished watching/reading */
  | 'COMPLETED'
  /** Currently watching/reading */
  | 'CURRENT'
  /** Stopped watching/reading before completing */
  | 'DROPPED'
  /** Paused watching/reading */
  | 'PAUSED'
  /** Planning to watch/read */
  | 'PLANNING'
  /** Re-watching/reading */
  | 'REPEATING';

/** The type of ranking */
export type MediaRankType =
  /** Ranking is based on the media's popularity */
  | 'POPULAR'
  /** Ranking is based on the media's ratings/score */
  | 'RATED';

/** Type of relation media has to its parent. */
export type MediaRelation =
  /** An adaption of this media into a different format */
  | 'ADAPTATION'
  /** An alternative version of the same media */
  | 'ALTERNATIVE'
  /** Shares at least 1 character */
  | 'CHARACTER'
  /** Version 2 only. */
  | 'COMPILATION'
  /** Version 2 only. */
  | 'CONTAINS'
  /** Other */
  | 'OTHER'
  /** The media a side story is from */
  | 'PARENT'
  /** Released before the relation */
  | 'PREQUEL'
  /** Version 3 only. The media is set in the same universe as another media */
  | 'SAME_UNIVERSE'
  /** Released after the relation */
  | 'SEQUEL'
  /** A side story of the parent media */
  | 'SIDE_STORY'
  /** Version 2 only. The source material the media was adapted from */
  | 'SOURCE'
  /** An alternative version of the media with a different primary focus */
  | 'SPIN_OFF'
  /** A shortened and summarized version */
  | 'SUMMARY';

export type MediaSeason =
  /** Predominantly started airing between October and November */
  | 'FALL'
  /** Predominantly started airing between April and June */
  | 'SPRING'
  /** Predominantly started airing between July and September */
  | 'SUMMER'
  /** Predominantly started airing between January and March */
  | 'WINTER';

/** Source type the media was adapted from */
export type MediaSource =
  /** Version 2+ only. Japanese Anime */
  | 'ANIME'
  /** Version 3 only. Comics excluding manga */
  | 'COMIC'
  /** Version 2+ only. Self-published works */
  | 'DOUJINSHI'
  /** Version 3 only. Games excluding video games */
  | 'GAME'
  /** Written work published in volumes */
  | 'LIGHT_NOVEL'
  /** Version 3 only. Live action media such as movies or TV show */
  | 'LIVE_ACTION'
  /** Asian comic book */
  | 'MANGA'
  /** Version 3 only. Multimedia project */
  | 'MULTIMEDIA_PROJECT'
  /** Version 2+ only. Written works not published in volumes */
  | 'NOVEL'
  /** An original production not based of another work */
  | 'ORIGINAL'
  /** Other */
  | 'OTHER'
  /** Version 3 only. Picture book */
  | 'PICTURE_BOOK'
  /** Video game */
  | 'VIDEO_GAME'
  /** Video game driven primary by text and narrative */
  | 'VISUAL_NOVEL'
  /** Version 3 only. Written works published online */
  | 'WEB_NOVEL';

/** The current releasing status of the media */
export type MediaStatus =
  /** Ended before the work could be finished */
  | 'CANCELLED'
  /** Has completed and is no longer being released */
  | 'FINISHED'
  /** Version 2 only. Is currently paused from releasing and will resume at a later date */
  | 'HIATUS'
  /** To be released at a later date */
  | 'NOT_YET_RELEASED'
  /** Currently releasing */
  | 'RELEASING';

/** Media type enum, anime or manga. */
export type MediaType =
  /** Japanese Anime */
  | 'ANIME'
  /** Asian comic */
  | 'MANGA';

/** Mod role enums */
export type ModRole =
  /** An AniList administrator */
  | 'ADMIN'
  /** An anime data moderator */
  | 'ANIME_DATA'
  /** A character data moderator */
  | 'CHARACTER_DATA'
  /** A community moderator */
  | 'COMMUNITY'
  /** An AniList developer */
  | 'DEVELOPER'
  /** A discord community moderator */
  | 'DISCORD_COMMUNITY'
  /** A lead anime data moderator */
  | 'LEAD_ANIME_DATA'
  /** A lead community moderator */
  | 'LEAD_COMMUNITY'
  /** A head developer of AniList */
  | 'LEAD_DEVELOPER'
  /** A lead manga data moderator */
  | 'LEAD_MANGA_DATA'
  /** A lead social media moderator */
  | 'LEAD_SOCIAL_MEDIA'
  /** A manga data moderator */
  | 'MANGA_DATA'
  /** A retired moderator */
  | 'RETIRED'
  /** A social media moderator */
  | 'SOCIAL_MEDIA'
  /** A staff data moderator */
  | 'STAFF_DATA';

/** Notification type enum */
export type NotificationType =
  /** A user has liked your activity */
  | 'ACTIVITY_LIKE'
  /** A user has mentioned you in their activity */
  | 'ACTIVITY_MENTION'
  /** A user has sent you message */
  | 'ACTIVITY_MESSAGE'
  /** A user has replied to your activity */
  | 'ACTIVITY_REPLY'
  /** A user has liked your activity reply */
  | 'ACTIVITY_REPLY_LIKE'
  /** A user has replied to activity you have also replied to */
  | 'ACTIVITY_REPLY_SUBSCRIBED'
  /** An anime you are currently watching has aired */
  | 'AIRING'
  /** A user's character submission has been accepted, partially accepted, or rejected */
  | 'CHARACTER_SUBMISSION_UPDATE'
  /** A user has followed you */
  | 'FOLLOWING'
  /** A user has asked to follow you */
  | 'FOLLOW_REQUEST'
  /** A user has accepted your request to follow them */
  | 'FOLLOW_REQUEST_ACCEPTED'
  /** An anime or manga has had a data change that affects how a user may track it in their lists */
  | 'MEDIA_DATA_CHANGE'
  /** An anime or manga on the user's list has been deleted from the site */
  | 'MEDIA_DELETION'
  /** Anime or manga entries on the user's list have been merged into a single entry */
  | 'MEDIA_MERGE'
  /** A user's submission has been accepted, partially accepted, or rejected */
  | 'MEDIA_SUBMISSION_UPDATE'
  /** A new anime or manga has been added to the site where its related media is on the user's list */
  | 'RELATED_MEDIA_ADDITION'
  /** A user's staff submission has been accepted, partially accepted, or rejected */
  | 'STAFF_SUBMISSION_UPDATE'
  /** A user has liked your forum comment */
  | 'THREAD_COMMENT_LIKE'
  /** A user has mentioned you in a forum comment */
  | 'THREAD_COMMENT_MENTION'
  /** A user has replied to your forum comment */
  | 'THREAD_COMMENT_REPLY'
  /** A user has liked your forum thread */
  | 'THREAD_LIKE'
  /** A user has commented in one of your subscribed forum threads */
  | 'THREAD_SUBSCRIBED';

/** Recommendation rating enums */
export type RecommendationRating =
  | 'NO_RATING'
  | 'RATE_DOWN'
  | 'RATE_UP';

/** Review rating enums */
export type ReviewRating =
  | 'DOWN_VOTE'
  | 'NO_VOTE'
  | 'UP_VOTE';

/** Media list scoring type */
export type ScoreFormat =
  /** An integer from 0-3. Should be represented in Smileys. 0 => No Score, 1 => :(, 2 => :|, 3 => :) */
  | 'POINT_3'
  /** An integer from 0-5. Should be represented in Stars */
  | 'POINT_5'
  /** An integer from 0-10 */
  | 'POINT_10'
  /** A float from 0-10 with 1 decimal place */
  | 'POINT_10_DECIMAL'
  /** An integer from 0-100 */
  | 'POINT_100';

/** The language the user wants to see staff and character names in */
export type UserStaffNameLanguage =
  /** The staff or character's name in their native language */
  | 'NATIVE'
  /** The romanization of the staff or character's native name */
  | 'ROMAJI'
  /** The romanization of the staff or character's native name, with western name ordering */
  | 'ROMAJI_WESTERN';

/** The language the user wants to see media titles in */
export type UserTitleLanguage =
  /** The official english title */
  | 'ENGLISH'
  /** The official english title, stylised by media creator */
  | 'ENGLISH_STYLISED'
  /** Official title in it's native language */
  | 'NATIVE'
  /** Official title in it's native language, stylised by media creator */
  | 'NATIVE_STYLISED'
  /** The romanization of the native language title */
  | 'ROMAJI'
  /** The romanization of the native language title, stylised by media creator */
  | 'ROMAJI_STYLISED';

export type GetAnimeBrowseQueryVariables = Exact<{
  genre?: string | null | undefined;
  format?: MediaFormat | null | undefined;
  status?: MediaStatus | null | undefined;
  seasonYear?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetAnimeBrowseQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, media: Array<{ id: number, bannerImage: string | null, genres: Array<string | null> | null, format: MediaFormat | null, status: MediaStatus | null, seasonYear: number | null, averageScore: number | null, episodes: number | null, title: { english: string | null, romaji: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { extraLarge: string | null, large: string | null } | null } | null> | null } | null };

export type GetAnimeByIdQueryVariables = Exact<{
  id: number;
}>;


export type GetAnimeByIdQuery = { Media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, characters: { edges: Array<{ role: CharacterRole | null, node: { id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null, staff: { edges: Array<{ role: string | null, node: { id: number, description: string | null, primaryOccupations: Array<string | null> | null, gender: string | null, bloodType: string | null, homeTown: string | null, languageV2: string | null, yearsActive: Array<number | null> | null, favourites: number | null, isFavourite: boolean, isFavouriteBlocked: boolean, age: number | null, siteUrl: string | null, name: { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null, dateOfDeath: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null, studios: { edges: Array<{ node: { id: number, name: string, isAnimationStudio: boolean, favourites: number | null, isFavourite: boolean, siteUrl: string | null, media: { pageInfo: { total: number | null, perPage: number | null, currentPage: number | null, lastPage: number | null, hasNextPage: boolean | null } | null } | null } | null } | null> | null } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null, isGeneralSpoiler: boolean | null, isMediaSpoiler: boolean | null, isAdult: boolean | null, userId: number | null } | null> | null, rankings: Array<{ id: number, rank: number, type: MediaRankType, format: MediaFormat, year: number | null, season: MediaSeason | null, allTime: boolean | null, context: string } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null, language: string | null, color: string | null, icon: string | null, notes: string | null, isDisabled: boolean | null } | null> | null, stats: { scoreDistribution: Array<{ score: number | null, amount: number | null } | null> | null, statusDistribution: Array<{ status: MediaListStatus | null, amount: number | null } | null> | null, airingProgression: Array<{ episode: number | null, score: number | null, watching: number | null } | null> | null } | null, trailer: { id: string | null, site: string | null, thumbnail: string | null } | null, reviews: { pageInfo: { total: number | null } | null } | null, recommendations: { pageInfo: { total: number | null } | null } | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null };

export type GetAnimeByTitleQueryVariables = Exact<{
  title: string;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetAnimeByTitleQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetAnimeCharactersQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetAnimeCharactersQuery = { Media: { characters: { edges: Array<{ role: CharacterRole | null, node: { id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null } | null };

export type GetAnimeListByGenreQueryVariables = Exact<{
  genre: string;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetAnimeListByGenreQuery = { Page: { pageInfo: { hasNextPage: boolean | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetAnimePopularQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetAnimePopularQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetAnimeRecommendationsQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetAnimeRecommendationsQuery = { Media: { recommendations: { edges: Array<{ node: { rating: number | null, mediaRecommendation: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null } | null> | null } | null } | null };

export type GetAnimeRelationsQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetAnimeRelationsQuery = { Media: { relations: { edges: Array<{ relationType: MediaRelation | null, node: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null } | null };

export type GetAnimeStaffQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetAnimeStaffQuery = { Media: { staff: { edges: Array<{ role: string | null, node: { id: number, description: string | null, primaryOccupations: Array<string | null> | null, gender: string | null, bloodType: string | null, homeTown: string | null, languageV2: string | null, yearsActive: Array<number | null> | null, favourites: number | null, isFavourite: boolean, isFavouriteBlocked: boolean, age: number | null, siteUrl: string | null, name: { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null, dateOfDeath: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null } | null };

export type GetAnimeTrendingQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetAnimeTrendingQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetSeasonalAnimeQueryVariables = Exact<{
  season?: MediaSeason | null | undefined;
  seasonYear?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetSeasonalAnimeQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, bannerImage: string | null, genres: Array<string | null> | null, seasonYear: number | null, season: MediaSeason | null, title: { english: string | null, romaji: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { extraLarge: string | null, large: string | null } | null } | null> | null } | null };

export type SearchAnimeQueryVariables = Exact<{
  query?: string | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type SearchAnimeQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type ToggleFavoriteAnimeMutationVariables = Exact<{
  animeId: number;
}>;


export type ToggleFavoriteAnimeMutation = { ToggleFavourite: { anime: { nodes: Array<{ id: number } | null> | null } | null } | null };

export type CharactersBirthdayTodayQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type CharactersBirthdayTodayQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, characters: Array<{ id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetCharacterByIdQueryVariables = Exact<{
  id: number;
}>;


export type GetCharacterByIdQuery = { Character: { isFavourite: boolean, favourites: number | null, id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavouriteBlocked: boolean, siteUrl: string | null, media: { nodes: Array<{ id: number, type: MediaType | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null } | null> | null } | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null } | null };

export type ToggleFavoriteCharacterMutationVariables = Exact<{
  charID: number;
}>;


export type ToggleFavoriteCharacterMutation = { ToggleFavourite: { characters: { nodes: Array<{ id: number } | null> | null } | null } | null };

export type AiringScheduleFragmentFragment = { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number };

export type CharacterBasicFragmentFragment = { id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null };

export type CharacterFragmentFragment = { id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null };

export type CharacterImageFragmentFragment = { large: string | null, medium: string | null };

export type CharacterNameFragmentFragment = { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null };

export type CoverImageFragmentFragment = { large: string | null, medium: string | null, extraLarge: string | null, color: string | null };

export type DateFragmentFragment = { year: number | null, month: number | null, day: number | null };

export type MediaBasicFragmentFragment = { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null };

export type MediaCoreFragmentFragment = { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null };

export type MediaDetailedFragmentFragment = { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null, isGeneralSpoiler: boolean | null, isMediaSpoiler: boolean | null, isAdult: boolean | null, userId: number | null } | null> | null, rankings: Array<{ id: number, rank: number, type: MediaRankType, format: MediaFormat, year: number | null, season: MediaSeason | null, allTime: boolean | null, context: string } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null, language: string | null, color: string | null, icon: string | null, notes: string | null, isDisabled: boolean | null } | null> | null, stats: { scoreDistribution: Array<{ score: number | null, amount: number | null } | null> | null, statusDistribution: Array<{ status: MediaListStatus | null, amount: number | null } | null> | null, airingProgression: Array<{ episode: number | null, score: number | null, watching: number | null } | null> | null } | null, trailer: { id: string | null, site: string | null, thumbnail: string | null } | null, reviews: { pageInfo: { total: number | null } | null } | null, recommendations: { pageInfo: { total: number | null } | null } | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null };

export type MediaExternalLinkBasicFragmentFragment = { id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null };

export type MediaExternalLinkFragmentFragment = { id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null, language: string | null, color: string | null, icon: string | null, notes: string | null, isDisabled: boolean | null };

export type MediaFragmentFragment = { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null };

export type MediaListFragmentFragment = { id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null };

export type MediaRankFragmentFragment = { id: number, rank: number, type: MediaRankType, format: MediaFormat, year: number | null, season: MediaSeason | null, allTime: boolean | null, context: string };

export type MediaStatsFragmentFragment = { scoreDistribution: Array<{ score: number | null, amount: number | null } | null> | null, statusDistribution: Array<{ status: MediaListStatus | null, amount: number | null } | null> | null, airingProgression: Array<{ episode: number | null, score: number | null, watching: number | null } | null> | null };

export type MediaTagBasicFragmentFragment = { id: number, name: string, description: string | null, category: string | null, rank: number | null };

export type MediaTagFragmentFragment = { id: number, name: string, description: string | null, category: string | null, rank: number | null, isGeneralSpoiler: boolean | null, isMediaSpoiler: boolean | null, isAdult: boolean | null, userId: number | null };

export type MediaTrailerFragmentFragment = { id: string | null, site: string | null, thumbnail: string | null };

export type RecommendationFragmentFragment = { id: number, rating: number | null, userRating: RecommendationRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null, mediaRecommendation: { id: number, title: { userPreferred: string | null } | null } | null };

export type ReviewFragmentFragment = { id: number, userId: number, mediaId: number, mediaType: MediaType | null, summary: string | null, body: string | null, rating: number | null, ratingAmount: number | null, score: number | null, private: boolean | null, siteUrl: string | null, createdAt: number, updatedAt: number, userRating: ReviewRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null };

export type ScoreDistributionFragmentFragment = { score: number | null, amount: number | null };

export type StaffBasicFragmentFragment = { id: number, description: string | null, primaryOccupations: Array<string | null> | null, gender: string | null, bloodType: string | null, homeTown: string | null, languageV2: string | null, yearsActive: Array<number | null> | null, favourites: number | null, isFavourite: boolean, isFavouriteBlocked: boolean, age: number | null, siteUrl: string | null, name: { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null, dateOfDeath: { year: number | null, month: number | null, day: number | null } | null };

export type StaffFragmentFragment = { id: number, description: string | null, primaryOccupations: Array<string | null> | null, gender: string | null, bloodType: string | null, homeTown: string | null, languageV2: string | null, yearsActive: Array<number | null> | null, favourites: number | null, isFavourite: boolean, isFavouriteBlocked: boolean, age: number | null, siteUrl: string | null, name: { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null, dateOfDeath: { year: number | null, month: number | null, day: number | null } | null };

export type StaffImageFragmentFragment = { large: string | null, medium: string | null };

export type StaffNameFragmentFragment = { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null };

export type StatusDistributionFragmentFragment = { status: MediaListStatus | null, amount: number | null };

export type StudioFragmentFragment = { id: number, name: string, isAnimationStudio: boolean, favourites: number | null, isFavourite: boolean, siteUrl: string | null, media: { pageInfo: { total: number | null, perPage: number | null, currentPage: number | null, lastPage: number | null, hasNextPage: boolean | null } | null } | null };

export type StudioNodeFragmentFragment = { id: number, name: string, isAnimationStudio: boolean, favourites: number | null, isFavourite: boolean, siteUrl: string | null };

export type TitleFragmentFragment = { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null };

export type UserAvatarFragmentFragment = { large: string | null, medium: string | null };

export type UserBasicFragmentFragment = { id: number, name: string, about: string | null, bannerImage: string | null, donatorTier: number | null, donatorBadge: string | null, isFollowing: boolean | null, isFollower: boolean | null, isBlocked: boolean | null, createdAt: number | null, updatedAt: number | null, unreadNotificationCount: number | null, bans: unknown, moderatorRoles: Array<ModRole | null> | null, moderatorStatus: string | null, siteUrl: string | null, avatar: { large: string | null, medium: string | null } | null, options: { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null } | null, mediaListOptions: { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null } | null, favourites: { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null } | null, statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null, stats: { watchedTime: number | null, chaptersRead: number | null } | null, previousNames: Array<{ name: string | null, createdAt: number | null, updatedAt: number | null } | null> | null };

export type UserFavouritesFragmentFragment = { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null };

export type UserFragmentFragment = { id: number, name: string, about: string | null, bannerImage: string | null, donatorTier: number | null, donatorBadge: string | null, isFollowing: boolean | null, isFollower: boolean | null, isBlocked: boolean | null, createdAt: number | null, updatedAt: number | null, unreadNotificationCount: number | null, bans: unknown, moderatorRoles: Array<ModRole | null> | null, moderatorStatus: string | null, siteUrl: string | null, avatar: { large: string | null, medium: string | null } | null, options: { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null } | null, mediaListOptions: { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null } | null, favourites: { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null } | null, statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null, stats: { watchedTime: number | null, chaptersRead: number | null } | null, previousNames: Array<{ name: string | null, createdAt: number | null, updatedAt: number | null } | null> | null };

export type UserMediaListOptionsFragmentFragment = { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null };

export type UserOptionsFragmentFragment = { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null };

export type UserStatisticsFragmentFragment = { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null };

export type GetMangaBrowseQueryVariables = Exact<{
  genre?: string | null | undefined;
  format?: MediaFormat | null | undefined;
  status?: MediaStatus | null | undefined;
  startDate?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMangaBrowseQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, media: Array<{ id: number, bannerImage: string | null, genres: Array<string | null> | null, format: MediaFormat | null, status: MediaStatus | null, averageScore: number | null, chapters: number | null, volumes: number | null, title: { english: string | null, romaji: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { extraLarge: string | null, large: string | null } | null, startDate: { year: number | null } | null } | null> | null } | null };

export type GetMangaByIdQueryVariables = Exact<{
  id: number;
}>;


export type GetMangaByIdQuery = { Media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null };

export type GetMangaByTitleQueryVariables = Exact<{
  title: string;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMangaByTitleQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetMangaCharactersQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetMangaCharactersQuery = { Media: { characters: { edges: Array<{ role: CharacterRole | null, node: { id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null } | null };

export type GetMangaListByGenreQueryVariables = Exact<{
  genre?: string | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMangaListByGenreQuery = { Page: { pageInfo: { hasNextPage: boolean | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetMangaPopularQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMangaPopularQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type GetMangaRecommendationsQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetMangaRecommendationsQuery = { Media: { recommendations: { edges: Array<{ node: { rating: number | null, mediaRecommendation: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null } | null> | null } | null } | null };

export type GetMangaRelationsQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetMangaRelationsQuery = { Media: { relations: { edges: Array<{ relationType: MediaRelation | null, node: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null } | null };

export type GetMangaStaffQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetMangaStaffQuery = { Media: { staff: { edges: Array<{ role: string | null, node: { id: number, description: string | null, primaryOccupations: Array<string | null> | null, gender: string | null, bloodType: string | null, homeTown: string | null, languageV2: string | null, yearsActive: Array<number | null> | null, favourites: number | null, isFavourite: boolean, isFavouriteBlocked: boolean, age: number | null, siteUrl: string | null, name: { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null, dateOfDeath: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null } | null };

export type GetMangaTrendingQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMangaTrendingQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type SearchMangaQueryVariables = Exact<{
  query?: string | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type SearchMangaQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type ToggleFavoriteMangaMutationVariables = Exact<{
  mangaId: number;
}>;


export type ToggleFavoriteMangaMutation = { ToggleFavourite: { manga: { nodes: Array<{ id: number } | null> | null } | null } | null };

export type DeleteReviewMutationVariables = Exact<{
  id?: number | null | undefined;
}>;


export type DeleteReviewMutation = { DeleteReview: { deleted: boolean | null } | null };

export type GetAiringScheduleQueryVariables = Exact<{
  id: number;
}>;


export type GetAiringScheduleQuery = { AiringSchedule: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null };

export type GetAiringSchedulesByMediaQueryVariables = Exact<{
  mediaId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetAiringSchedulesByMediaQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, airingSchedules: Array<{ id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null> | null } | null };

export type GetGenresQueryVariables = Exact<{ [key: string]: never; }>;


export type GetGenresQuery = { GenreCollection: Array<string | null> | null };

export type GetMediaByIdQueryVariables = Exact<{
  id: number;
}>;


export type GetMediaByIdQuery = { Media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null };

export type GetMediaReviewsQueryVariables = Exact<{
  mediaId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMediaReviewsQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, reviews: Array<{ id: number, userId: number, mediaId: number, mediaType: MediaType | null, summary: string | null, body: string | null, rating: number | null, ratingAmount: number | null, score: number | null, private: boolean | null, siteUrl: string | null, createdAt: number, updatedAt: number, userRating: ReviewRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null } | null> | null } | null };

export type GetMediaTagsQueryVariables = Exact<{
  status?: number | null | undefined;
}>;


export type GetMediaTagsQuery = { MediaTagCollection: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null, isGeneralSpoiler: boolean | null, isMediaSpoiler: boolean | null, isAdult: boolean | null, userId: number | null } | null> | null };

export type GetRecommendationsPageQueryVariables = Exact<{
  mediaId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetRecommendationsPageQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, recommendations: Array<{ id: number, rating: number | null, userRating: RecommendationRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null, mediaRecommendation: { id: number, title: { userPreferred: string | null } | null } | null } | null> | null } | null };

export type RateReviewMutationVariables = Exact<{
  reviewId?: number | null | undefined;
  rating?: ReviewRating | null | undefined;
}>;


export type RateReviewMutation = { RateReview: { id: number, userId: number, mediaId: number, mediaType: MediaType | null, summary: string | null, body: string | null, rating: number | null, ratingAmount: number | null, score: number | null, private: boolean | null, siteUrl: string | null, createdAt: number, updatedAt: number, userRating: ReviewRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null } | null };

export type SaveRecommendationMutationVariables = Exact<{
  mediaId?: number | null | undefined;
  mediaRecommendationId?: number | null | undefined;
  rating?: RecommendationRating | null | undefined;
}>;


export type SaveRecommendationMutation = { SaveRecommendation: { id: number, rating: number | null, userRating: RecommendationRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null, mediaRecommendation: { id: number, title: { userPreferred: string | null } | null } | null } | null };

export type SaveReviewMutationVariables = Exact<{
  id?: number | null | undefined;
  mediaId?: number | null | undefined;
  body?: string | null | undefined;
  summary?: string | null | undefined;
  score?: number | null | undefined;
  private?: boolean | null | undefined;
}>;


export type SaveReviewMutation = { SaveReview: { id: number, userId: number, mediaId: number, mediaType: MediaType | null, summary: string | null, body: string | null, rating: number | null, ratingAmount: number | null, score: number | null, private: boolean | null, siteUrl: string | null, createdAt: number, updatedAt: number, userRating: ReviewRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null } | null };

export type GetMediaByIdsQueryVariables = Exact<{
  ids?: Array<number | null | undefined> | number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetMediaByIdsQuery = { Page: { pageInfo: { hasNextPage: boolean | null } | null, media: Array<{ id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, nextAiringEpisode: { id: number, airingAt: number, timeUntilAiring: number, episode: number, mediaId: number } | null, tags: Array<{ id: number, name: string, description: string | null, category: string | null, rank: number | null } | null> | null, externalLinks: Array<{ id: number, url: string | null, site: string, siteId: number | null, type: ExternalLinkType | null } | null> | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null };

export type DeleteCustomListMutationVariables = Exact<{
  customList?: string | null | undefined;
  type?: MediaType | null | undefined;
}>;


export type DeleteCustomListMutation = { DeleteCustomList: { deleted: boolean | null } | null };

export type DeleteMediaListEntryMutationVariables = Exact<{
  id: number;
}>;


export type DeleteMediaListEntryMutation = { DeleteMediaListEntry: { deleted: boolean | null } | null };

export type GetMediaListQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetMediaListQuery = { MediaList: { id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null };

export type GetMediaListByUserQueryVariables = Exact<{
  userId?: number | null | undefined;
  mediaType?: MediaType | null | undefined;
  status?: MediaListStatus | null | undefined;
}>;


export type GetMediaListByUserQuery = { MediaListCollection: { lists: Array<{ name: string | null, status: MediaListStatus | null, isCustomList: boolean | null, isSplitCompletedList: boolean | null, entries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null> | null } | null };

export type GetMediaListByUserByUsernameQueryVariables = Exact<{
  userName?: string | null | undefined;
  mediaType?: MediaType | null | undefined;
  status?: MediaListStatus | null | undefined;
}>;


export type GetMediaListByUserByUsernameQuery = { MediaListCollection: { lists: Array<{ name: string | null, status: MediaListStatus | null, isCustomList: boolean | null, isSplitCompletedList: boolean | null, entries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null> | null } | null };

export type SaveMediaListEntryMutationVariables = Exact<{
  mediaId?: number | null | undefined;
  id?: number | null | undefined;
  status?: MediaListStatus | null | undefined;
  score?: number | null | undefined;
  scoreRaw?: number | null | undefined;
  progress?: number | null | undefined;
  progressVolumes?: number | null | undefined;
  repeat?: number | null | undefined;
  private?: boolean | null | undefined;
  notes?: string | null | undefined;
  startedAt?: FuzzyDateInput | null | undefined;
  completedAt?: FuzzyDateInput | null | undefined;
  advancedScores?: Array<number | null | undefined> | number | null | undefined;
  customLists?: Array<string | null | undefined> | string | null | undefined;
  hiddenFromStatusLists?: boolean | null | undefined;
  priority?: number | null | undefined;
}>;


export type SaveMediaListEntryMutation = { SaveMediaListEntry: { id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null };

export type UpdateMediaListEntriesMutationVariables = Exact<{
  ids?: Array<number | null | undefined> | number | null | undefined;
  status?: MediaListStatus | null | undefined;
  score?: number | null | undefined;
  scoreRaw?: number | null | undefined;
  progress?: number | null | undefined;
  progressVolumes?: number | null | undefined;
  repeat?: number | null | undefined;
  private?: boolean | null | undefined;
  notes?: string | null | undefined;
  startedAt?: FuzzyDateInput | null | undefined;
  completedAt?: FuzzyDateInput | null | undefined;
  advancedScores?: Array<number | null | undefined> | number | null | undefined;
  hiddenFromStatusLists?: boolean | null | undefined;
  priority?: number | null | undefined;
}>;


export type UpdateMediaListEntriesMutation = { UpdateMediaListEntries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null };

export type GetMediaListEntryQueryVariables = Exact<{
  mediaId: number;
}>;


export type GetMediaListEntryQuery = { Viewer: { id: number } | null, Media: { mediaListEntry: { id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null } | null };

export type DeleteActivityMutationVariables = Exact<{
  id?: number | null | undefined;
}>;


export type DeleteActivityMutation = { DeleteActivity: { deleted: boolean | null } | null };

export type DeleteActivityReplyMutationVariables = Exact<{
  id?: number | null | undefined;
}>;


export type DeleteActivityReplyMutation = { DeleteActivityReply: { deleted: boolean | null } | null };

export type DeleteThreadMutationVariables = Exact<{
  id?: number | null | undefined;
}>;


export type DeleteThreadMutation = { DeleteThread: { deleted: boolean | null } | null };

export type DeleteThreadCommentMutationVariables = Exact<{
  id?: number | null | undefined;
}>;


export type DeleteThreadCommentMutation = { DeleteThreadComment: { deleted: boolean | null } | null };

export type GetActivitiesQueryVariables = Exact<{
  userId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetActivitiesQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, activities: Array<
      | { __typename: 'ListActivity', id: number, type: ActivityType | null, userId: number | null, createdAt: number, status: string | null, progress: string | null }
      | { __typename: 'MessageActivity', id: number, type: ActivityType | null, messengerId: number | null, createdAt: number, message: string | null }
      | { __typename: 'TextActivity', id: number, type: ActivityType | null, userId: number | null, createdAt: number, text: string | null }
     | null> | null } | null };

export type GetActivityQueryVariables = Exact<{
  id: number;
}>;


export type GetActivityQuery = { Activity:
    | { __typename: 'ListActivity', id: number, type: ActivityType | null, userId: number | null, createdAt: number, status: string | null, progress: string | null }
    | { __typename: 'MessageActivity', id: number, type: ActivityType | null, messengerId: number | null, createdAt: number, message: string | null }
    | { __typename: 'TextActivity', id: number, type: ActivityType | null, userId: number | null, createdAt: number, text: string | null }
   | null };

export type GetActivityRepliesQueryVariables = Exact<{
  activityId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetActivityRepliesQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, activityReplies: Array<{ id: number, activityId: number | null, userId: number | null, text: string | null, createdAt: number, likeCount: number, isLiked: boolean | null, user: { id: number, name: string } | null } | null> | null } | null };

export type GetActivityReplyQueryVariables = Exact<{
  id: number;
}>;


export type GetActivityReplyQuery = { ActivityReply: { id: number, activityId: number | null, userId: number | null, text: string | null, createdAt: number, likeCount: number, isLiked: boolean | null, user: { id: number, name: string } | null } | null };

export type GetFollowersQueryVariables = Exact<{
  userId: number;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetFollowersQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, followers: Array<{ id: number, name: string, siteUrl: string | null } | null> | null } | null };

export type GetFollowingQueryVariables = Exact<{
  userId: number;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetFollowingQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, following: Array<{ id: number, name: string, siteUrl: string | null } | null> | null } | null };

export type GetMarkdownQueryVariables = Exact<{
  markdown: string;
}>;


export type GetMarkdownQuery = { Markdown: { html: string | null } | null };

export type GetNotificationsQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
  resetNotificationCount?: boolean | null | undefined;
}>;


export type GetNotificationsQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, notifications: Array<
      | { __typename: 'ActivityLikeNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ActivityMentionNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ActivityMessageNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ActivityReplyLikeNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ActivityReplyNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ActivityReplySubscribedNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'AiringNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'CharacterSubmissionUpdateNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'FollowRequestAcceptedNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'FollowRequestNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'FollowingNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'MediaDataChangeNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'MediaDeletionNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'MediaMergeNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'MediaSubmissionUpdateNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'RelatedMediaAdditionNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'StaffSubmissionUpdateNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ThreadCommentLikeNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ThreadCommentMentionNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ThreadCommentReplyNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ThreadCommentSubscribedNotification', id: number, type: NotificationType | null, createdAt: number | null }
      | { __typename: 'ThreadLikeNotification', id: number, type: NotificationType | null, createdAt: number | null }
     | null> | null } | null };

export type GetSiteStatisticsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetSiteStatisticsQuery = { SiteStatistics: { users: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null, anime: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null, manga: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null, characters: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null, staff: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null, studios: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null, reviews: { nodes: Array<{ count: number, date: number, change: number } | null> | null } | null } | null };

export type GetThreadQueryVariables = Exact<{
  id: number;
}>;


export type GetThreadQuery = { Thread: { id: number, title: string | null, body: string | null, userId: number, createdAt: number, updatedAt: number, replyCount: number | null, viewCount: number | null, likeCount: number, isLocked: boolean | null, isSticky: boolean | null, isSubscribed: boolean | null, user: { id: number, name: string } | null } | null };

export type GetThreadCommentQueryVariables = Exact<{
  id: number;
}>;


export type GetThreadCommentQuery = { ThreadComment: Array<{ id: number, threadId: number | null, userId: number | null, comment: string | null, createdAt: number, updatedAt: number, likeCount: number, isLiked: boolean | null, user: { id: number, name: string } | null } | null> | null };

export type GetThreadCommentsQueryVariables = Exact<{
  threadId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetThreadCommentsQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, threadComments: Array<{ id: number, threadId: number | null, userId: number | null, comment: string | null, createdAt: number, updatedAt: number, likeCount: number, isLiked: boolean | null, user: { id: number, name: string } | null } | null> | null } | null };

export type GetThreadsQueryVariables = Exact<{
  search?: string | null | undefined;
  userId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetThreadsQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, threads: Array<{ id: number, title: string | null, body: string | null, userId: number, createdAt: number, updatedAt: number, replyCount: number | null, viewCount: number | null, likeCount: number, isLocked: boolean | null, isSticky: boolean | null, isSubscribed: boolean | null, user: { id: number, name: string } | null } | null> | null } | null };

export type SaveActivityReplyMutationVariables = Exact<{
  id?: number | null | undefined;
  activityId?: number | null | undefined;
  text?: string | null | undefined;
  asMod?: boolean | null | undefined;
}>;


export type SaveActivityReplyMutation = { SaveActivityReply: { id: number, activityId: number | null, userId: number | null, text: string | null, createdAt: number, likeCount: number, isLiked: boolean | null, user: { id: number, name: string } | null } | null };

export type SaveMessageActivityMutationVariables = Exact<{
  id?: number | null | undefined;
  message?: string | null | undefined;
  recipientId?: number | null | undefined;
  private?: boolean | null | undefined;
  locked?: boolean | null | undefined;
  asMod?: boolean | null | undefined;
}>;


export type SaveMessageActivityMutation = { SaveMessageActivity: { id: number, type: ActivityType | null, messengerId: number | null, createdAt: number, message: string | null, isLiked: boolean | null, isLocked: boolean | null, likeCount: number, siteUrl: string | null } | null };

export type SaveTextActivityMutationVariables = Exact<{
  id?: number | null | undefined;
  text?: string | null | undefined;
  locked?: boolean | null | undefined;
}>;


export type SaveTextActivityMutation = { SaveTextActivity: { id: number, type: ActivityType | null, userId: number | null, createdAt: number, text: string | null, isLiked: boolean | null, isLocked: boolean | null, likeCount: number, siteUrl: string | null } | null };

export type SaveThreadMutationVariables = Exact<{
  id?: number | null | undefined;
  title?: string | null | undefined;
  body?: string | null | undefined;
  categories?: Array<number | null | undefined> | number | null | undefined;
  mediaCategories?: Array<number | null | undefined> | number | null | undefined;
  sticky?: boolean | null | undefined;
  locked?: boolean | null | undefined;
}>;


export type SaveThreadMutation = { SaveThread: { id: number, title: string | null, body: string | null, userId: number, createdAt: number, updatedAt: number, replyCount: number | null, viewCount: number | null, likeCount: number, isLocked: boolean | null, isSticky: boolean | null, isSubscribed: boolean | null, user: { id: number, name: string } | null } | null };

export type SaveThreadCommentMutationVariables = Exact<{
  id?: number | null | undefined;
  threadId?: number | null | undefined;
  parentCommentId?: number | null | undefined;
  comment?: string | null | undefined;
  locked?: boolean | null | undefined;
}>;


export type SaveThreadCommentMutation = { SaveThreadComment: { id: number, threadId: number | null, userId: number | null, comment: string | null, createdAt: number, updatedAt: number, likeCount: number, isLiked: boolean | null, user: { id: number, name: string } | null } | null };

export type ToggleActivityPinMutationVariables = Exact<{
  id?: number | null | undefined;
  pinned?: boolean | null | undefined;
}>;


export type ToggleActivityPinMutation = { ToggleActivityPin:
    | { __typename: 'ListActivity', id: number, isPinned: boolean | null }
    | { __typename: 'MessageActivity', id: number, isPinned: boolean | null }
    | { __typename: 'TextActivity', id: number, isPinned: boolean | null }
   | null };

export type ToggleActivitySubscriptionMutationVariables = Exact<{
  activityId?: number | null | undefined;
  subscribe?: boolean | null | undefined;
}>;


export type ToggleActivitySubscriptionMutation = { ToggleActivitySubscription:
    | { __typename: 'ListActivity', id: number, isSubscribed: boolean | null }
    | { __typename: 'MessageActivity', id: number, isSubscribed: boolean | null }
    | { __typename: 'TextActivity', id: number, isSubscribed: boolean | null }
   | null };

export type ToggleFollowMutationVariables = Exact<{
  userId?: number | null | undefined;
}>;


export type ToggleFollowMutation = { ToggleFollow: { id: number, name: string, isFollowing: boolean | null, siteUrl: string | null } | null };

export type ToggleLikeMutationVariables = Exact<{
  id?: number | null | undefined;
  type?: LikeableType | null | undefined;
}>;


export type ToggleLikeMutation = { ToggleLikeV2:
    | { __typename: 'ActivityReply', id: number }
    | { __typename: 'ListActivity', id: number }
    | { __typename: 'MessageActivity', id: number }
    | { __typename: 'TextActivity', id: number }
    | { __typename: 'Thread', id: number }
    | { __typename: 'ThreadComment', id: number }
   | null };

export type ToggleThreadSubscriptionMutationVariables = Exact<{
  threadId?: number | null | undefined;
  subscribe?: boolean | null | undefined;
}>;


export type ToggleThreadSubscriptionMutation = { ToggleThreadSubscription: { id: number, isSubscribed: boolean | null } | null };

export type GetStaffByIdQueryVariables = Exact<{
  id: number;
}>;


export type GetStaffByIdQuery = { Staff: { isFavourite: boolean, favourites: number | null, id: number, description: string | null, primaryOccupations: Array<string | null> | null, gender: string | null, bloodType: string | null, homeTown: string | null, languageV2: string | null, yearsActive: Array<number | null> | null, isFavouriteBlocked: boolean, age: number | null, siteUrl: string | null, staffMedia: { nodes: Array<{ id: number, type: MediaType | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, description: string | null, gender: string | null, age: string | null, bloodType: string | null, isFavourite: boolean, isFavouriteBlocked: boolean, favourites: number | null, siteUrl: string | null, name: { alternative: Array<string | null> | null, alternativeSpoiler: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null } | null> | null } | null, characterMedia: { nodes: Array<{ id: number, type: MediaType | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null } | null> | null } | null, name: { full: string | null, native: string | null, first: string | null, middle: string | null, last: string | null, userPreferred: string | null } | null, image: { large: string | null, medium: string | null } | null, dateOfBirth: { year: number | null, month: number | null, day: number | null } | null, dateOfDeath: { year: number | null, month: number | null, day: number | null } | null } | null };

export type StaffBirthdayTodayQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type StaffBirthdayTodayQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, staff: Array<{ id: number, name: { alternative: Array<string | null> | null, first: string | null, full: string | null, last: string | null, middle: string | null, native: string | null, userPreferred: string | null } | null } | null> | null } | null };

export type ToggleFavoriteStaffMutationVariables = Exact<{
  staffID: number;
}>;


export type ToggleFavoriteStaffMutation = { ToggleFavourite: { staff: { nodes: Array<{ id: number } | null> | null } | null } | null };

export type GetStudioByIdQueryVariables = Exact<{
  id: number;
}>;


export type GetStudioByIdQuery = { Studio: { id: number, name: string, isAnimationStudio: boolean, favourites: number | null, isFavourite: boolean, siteUrl: string | null, media: { pageInfo: { total: number | null, perPage: number | null, currentPage: number | null, lastPage: number | null, hasNextPage: boolean | null } | null } | null } | null };

export type SearchStudioQueryVariables = Exact<{
  query?: string | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type SearchStudioQuery = { Page: { pageInfo: { total: number | null, perPage: number | null, currentPage: number | null, lastPage: number | null, hasNextPage: boolean | null } | null, studios: Array<{ id: number, name: string, isAnimationStudio: boolean, favourites: number | null, isFavourite: boolean, siteUrl: string | null } | null> | null } | null };

export type ToggleFavoriteStudioMutationVariables = Exact<{
  studioId: number;
}>;


export type ToggleFavoriteStudioMutation = { ToggleFavourite: { studios: { nodes: Array<{ id: number } | null> | null } | null } | null };

export type GetUserAnimeListQueryVariables = Exact<{
  userId?: number | null | undefined;
  status?: MediaListStatus | null | undefined;
}>;


export type GetUserAnimeListQuery = { MediaListCollection: { lists: Array<{ name: string | null, status: MediaListStatus | null, isCustomList: boolean | null, isSplitCompletedList: boolean | null, entries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null> | null } | null };

export type GetUserAnimeListByUsernameQueryVariables = Exact<{
  userName?: string | null | undefined;
  status?: MediaListStatus | null | undefined;
}>;


export type GetUserAnimeListByUsernameQuery = { MediaListCollection: { lists: Array<{ name: string | null, status: MediaListStatus | null, isCustomList: boolean | null, isSplitCompletedList: boolean | null, entries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null> | null } | null };

export type GetUserInfoQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetUserInfoQuery = { User: { id: number, name: string, about: string | null, bannerImage: string | null, donatorTier: number | null, donatorBadge: string | null, isFollowing: boolean | null, isFollower: boolean | null, isBlocked: boolean | null, createdAt: number | null, updatedAt: number | null, unreadNotificationCount: number | null, bans: unknown, moderatorRoles: Array<ModRole | null> | null, moderatorStatus: string | null, siteUrl: string | null, avatar: { large: string | null, medium: string | null } | null, options: { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null } | null, mediaListOptions: { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null } | null, favourites: { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null } | null, statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null, stats: { watchedTime: number | null, chaptersRead: number | null } | null, previousNames: Array<{ name: string | null, createdAt: number | null, updatedAt: number | null } | null> | null } | null };

export type GetUserInfoByUsernameQueryVariables = Exact<{
  userName?: string | null | undefined;
}>;


export type GetUserInfoByUsernameQuery = { User: { id: number, name: string, about: string | null, bannerImage: string | null, donatorTier: number | null, donatorBadge: string | null, isFollowing: boolean | null, isFollower: boolean | null, isBlocked: boolean | null, createdAt: number | null, updatedAt: number | null, unreadNotificationCount: number | null, bans: unknown, moderatorRoles: Array<ModRole | null> | null, moderatorStatus: string | null, siteUrl: string | null, avatar: { large: string | null, medium: string | null } | null, options: { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null } | null, mediaListOptions: { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null } | null, favourites: { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null } | null, statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null, stats: { watchedTime: number | null, chaptersRead: number | null } | null, previousNames: Array<{ name: string | null, createdAt: number | null, updatedAt: number | null } | null> | null } | null };

export type GetUserListQueryVariables = Exact<{
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetUserListQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null } | null, users: Array<{ id: number, name: string, about: string | null, bannerImage: string | null, donatorTier: number | null, donatorBadge: string | null, isFollowing: boolean | null, isFollower: boolean | null, isBlocked: boolean | null, createdAt: number | null, updatedAt: number | null, unreadNotificationCount: number | null, bans: unknown, moderatorRoles: Array<ModRole | null> | null, moderatorStatus: string | null, siteUrl: string | null, avatar: { large: string | null, medium: string | null } | null, options: { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null } | null, mediaListOptions: { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null } | null, favourites: { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null } | null, statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null, stats: { watchedTime: number | null, chaptersRead: number | null } | null, previousNames: Array<{ name: string | null, createdAt: number | null, updatedAt: number | null } | null> | null } | null> | null } | null };

export type GetUserMangaListQueryVariables = Exact<{
  userId?: number | null | undefined;
  status?: MediaListStatus | null | undefined;
}>;


export type GetUserMangaListQuery = { MediaListCollection: { lists: Array<{ name: string | null, status: MediaListStatus | null, isCustomList: boolean | null, isSplitCompletedList: boolean | null, entries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null> | null } | null };

export type GetUserMangaListByUsernameQueryVariables = Exact<{
  userName?: string | null | undefined;
  status?: MediaListStatus | null | undefined;
}>;


export type GetUserMangaListByUsernameQuery = { MediaListCollection: { lists: Array<{ name: string | null, status: MediaListStatus | null, isCustomList: boolean | null, isSplitCompletedList: boolean | null, entries: Array<{ id: number, mediaId: number, userId: number, status: MediaListStatus | null, score: number | null, progress: number | null, progressVolumes: number | null, repeat: number | null, priority: number | null, private: boolean | null, notes: string | null, hiddenFromStatusLists: boolean | null, customLists: unknown, advancedScores: unknown, updatedAt: number | null, createdAt: number | null, startedAt: { year: number | null, month: number | null, day: number | null } | null, completedAt: { year: number | null, month: number | null, day: number | null } | null, media: { id: number, idMal: number | null, bannerImage: string | null, description: string | null, format: MediaFormat | null, status: MediaStatus | null, type: MediaType | null, episodes: number | null, chapters: number | null, volumes: number | null, duration: number | null, genres: Array<string | null> | null, averageScore: number | null, meanScore: number | null, popularity: number | null, favourites: number | null, trending: number | null, source: MediaSource | null, countryOfOrigin: string | null, isAdult: boolean | null, isLicensed: boolean | null, isLocked: boolean | null, isFavourite: boolean, isFavouriteBlocked: boolean, hashtag: string | null, synonyms: Array<string | null> | null, season: MediaSeason | null, seasonYear: number | null, siteUrl: string | null, updatedAt: number | null, autoCreateForumThread: boolean | null, isRecommendationBlocked: boolean | null, isReviewBlocked: boolean | null, modNotes: string | null, title: { romaji: string | null, english: string | null, native: string | null, userPreferred: string | null } | null, coverImage: { large: string | null, medium: string | null, extraLarge: string | null, color: string | null } | null, startDate: { year: number | null, month: number | null, day: number | null } | null, endDate: { year: number | null, month: number | null, day: number | null } | null } | null } | null> | null } | null> | null } | null };

export type GetUserReviewsQueryVariables = Exact<{
  userId?: number | null | undefined;
  page?: number | null | undefined;
  perPage?: number | null | undefined;
}>;


export type GetUserReviewsQuery = { Page: { pageInfo: { hasNextPage: boolean | null, currentPage: number | null, total: number | null } | null, reviews: Array<{ id: number, userId: number, mediaId: number, mediaType: MediaType | null, summary: string | null, body: string | null, rating: number | null, ratingAmount: number | null, score: number | null, private: boolean | null, siteUrl: string | null, createdAt: number, updatedAt: number, userRating: ReviewRating | null, user: { id: number, name: string } | null, media: { id: number, title: { userPreferred: string | null } | null } | null } | null> | null } | null };

export type GetUserStatisticsQueryVariables = Exact<{
  id?: number | null | undefined;
}>;


export type GetUserStatisticsQuery = { User: { statistics: { anime: { count: number, meanScore: number, minutesWatched: number, episodesWatched: number, standardDeviation: number, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { id: number, name: string } | null } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null } | null, manga: { count: number, meanScore: number, chaptersRead: number, volumesRead: number, standardDeviation: number, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { id: number, name: string } | null } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null } | null } | null } | null };

export type GetUserStatisticsByUsernameQueryVariables = Exact<{
  userName?: string | null | undefined;
}>;


export type GetUserStatisticsByUsernameQuery = { User: { statistics: { anime: { count: number, meanScore: number, minutesWatched: number, episodesWatched: number, standardDeviation: number, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { id: number, name: string } | null } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null } | null, manga: { count: number, meanScore: number, chaptersRead: number, volumesRead: number, standardDeviation: number, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { id: number, name: string } | null } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null } | null } | null } | null };

export type GetViewerQueryVariables = Exact<{ [key: string]: never; }>;


export type GetViewerQuery = { Viewer: { id: number, name: string, about: string | null, bannerImage: string | null, donatorTier: number | null, donatorBadge: string | null, isFollowing: boolean | null, isFollower: boolean | null, isBlocked: boolean | null, createdAt: number | null, updatedAt: number | null, unreadNotificationCount: number | null, bans: unknown, moderatorRoles: Array<ModRole | null> | null, moderatorStatus: string | null, siteUrl: string | null, avatar: { large: string | null, medium: string | null } | null, options: { titleLanguage: UserTitleLanguage | null, displayAdultContent: boolean | null, airingNotifications: boolean | null, profileColor: string | null, timezone: string | null, activityMergeTime: number | null, staffNameLanguage: UserStaffNameLanguage | null, restrictMessagesToFollowing: boolean | null, notificationOptions: Array<{ type: NotificationType | null, enabled: boolean | null } | null> | null, disabledListActivity: Array<{ disabled: boolean | null, type: MediaListStatus | null } | null> | null } | null, mediaListOptions: { scoreFormat: ScoreFormat | null, rowOrder: string | null, useLegacyLists: boolean | null, sharedTheme: unknown, sharedThemeEnabled: boolean | null, animeList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null, mangaList: { sectionOrder: Array<string | null> | null, splitCompletedSectionByFormat: boolean | null, customLists: Array<string | null> | null, advancedScoring: Array<string | null> | null, advancedScoringEnabled: boolean | null } | null } | null, favourites: { anime: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, manga: { nodes: Array<{ id: number, title: { romaji: string | null } | null } | null> | null } | null, characters: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, staff: { nodes: Array<{ id: number, name: { full: string | null } | null } | null> | null } | null, studios: { nodes: Array<{ id: number, name: string } | null> | null } | null } | null, statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null, stats: { watchedTime: number | null, chaptersRead: number | null } | null, previousNames: Array<{ name: string | null, createdAt: number | null, updatedAt: number | null } | null> | null } | null };

export type GetViewerStatisticsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetViewerStatisticsQuery = { Viewer: { statistics: { anime: { count: number, meanScore: number, standardDeviation: number, minutesWatched: number, episodesWatched: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, minutesWatched: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, minutesWatched: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, minutesWatched: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, tags: Array<{ count: number, meanScore: number, minutesWatched: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, minutesWatched: number } | null> | null, voiceActors: Array<{ count: number, meanScore: number, minutesWatched: number, characterIds: Array<number | null>, mediaIds: Array<number | null>, voiceActor: { id: number, name: { full: string | null } | null } | null } | null> | null, staff: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, minutesWatched: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null, manga: { count: number, meanScore: number, standardDeviation: number, chaptersRead: number, volumesRead: number, scores: Array<{ score: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, lengths: Array<{ length: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, formats: Array<{ format: MediaFormat | null, count: number, meanScore: number, chaptersRead: number } | null> | null, statuses: Array<{ status: MediaListStatus | null, count: number, meanScore: number, chaptersRead: number } | null> | null, releaseYears: Array<{ releaseYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, startYears: Array<{ startYear: number | null, count: number, meanScore: number, chaptersRead: number } | null> | null, genres: Array<{ genre: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, tags: Array<{ count: number, meanScore: number, chaptersRead: number, tag: { name: string } | null } | null> | null, countries: Array<{ country: string | null, count: number, meanScore: number, chaptersRead: number } | null> | null, staff: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, staff: { id: number, name: { full: string | null } | null } | null } | null> | null, studios: Array<{ count: number, meanScore: number, chaptersRead: number, mediaIds: Array<number | null>, studio: { id: number, name: string } | null } | null> | null } | null } | null } | null };

const AiringScheduleFragment = "fragment AiringScheduleFragment on AiringSchedule{id airingAt timeUntilAiring episode mediaId}";

const CharacterBasicFragment = "fragment CharacterBasicFragment on Character{id name{...CharacterNameFragment}image{...CharacterImageFragment}description gender dateOfBirth{...DateFragment}age bloodType isFavourite isFavouriteBlocked favourites siteUrl}";

const CharacterFragment = "fragment CharacterFragment on Character{...CharacterBasicFragment}";

const CharacterImageFragment = "fragment CharacterImageFragment on CharacterImage{large medium}";

const CharacterNameFragment = "fragment CharacterNameFragment on CharacterName{alternative alternativeSpoiler first full last middle native userPreferred}";

const CoverImageFragment = "fragment CoverImageFragment on MediaCoverImage{large medium extraLarge color}";

const DateFragment = "fragment DateFragment on FuzzyDate{year month day}";

const MediaBasicFragment = "fragment MediaBasicFragment on Media{...MediaCoreFragment tags{...MediaTagBasicFragment}externalLinks{...MediaExternalLinkBasicFragment}}";

const MediaCoreFragment = "fragment MediaCoreFragment on Media{id idMal title{...TitleFragment}coverImage{...CoverImageFragment}bannerImage description format status type episodes chapters volumes duration genres averageScore meanScore popularity favourites trending source countryOfOrigin isAdult isLicensed isLocked isFavourite isFavouriteBlocked hashtag synonyms startDate{...DateFragment}endDate{...DateFragment}season seasonYear siteUrl updatedAt autoCreateForumThread isRecommendationBlocked isReviewBlocked modNotes}";

const MediaDetailedFragment = "fragment MediaDetailedFragment on Media{...MediaCoreFragment tags{...MediaTagFragment}rankings{...MediaRankFragment}externalLinks{...MediaExternalLinkFragment}stats{...MediaStatsFragment}trailer{...MediaTrailerFragment}reviews(page:1 perPage:1){pageInfo{total}}recommendations(page:1 perPage:1){pageInfo{total}}}";

const MediaExternalLinkBasicFragment = "fragment MediaExternalLinkBasicFragment on MediaExternalLink{id url site siteId type}";

const MediaExternalLinkFragment = "fragment MediaExternalLinkFragment on MediaExternalLink{id url site siteId type language color icon notes isDisabled}";

const MediaFragment = "fragment MediaFragment on Media{...MediaBasicFragment nextAiringEpisode{id airingAt timeUntilAiring episode mediaId}}";

const MediaListFragment = "fragment MediaListFragment on MediaList{id mediaId userId status score progress progressVolumes repeat priority private notes hiddenFromStatusLists customLists advancedScores startedAt{...DateFragment}completedAt{...DateFragment}updatedAt createdAt media{...MediaCoreFragment}}";

const MediaRankFragment = "fragment MediaRankFragment on MediaRank{id rank type format year season allTime context}";

const MediaStatsFragment = "fragment MediaStatsFragment on MediaStats{scoreDistribution{...ScoreDistributionFragment}statusDistribution{...StatusDistributionFragment}airingProgression{episode score watching}}";

const MediaTagBasicFragment = "fragment MediaTagBasicFragment on MediaTag{id name description category rank}";

const MediaTagFragment = "fragment MediaTagFragment on MediaTag{id name description category rank isGeneralSpoiler isMediaSpoiler isAdult userId}";

const MediaTrailerFragment = "fragment MediaTrailerFragment on MediaTrailer{id site thumbnail}";

const RecommendationFragment = "fragment RecommendationFragment on Recommendation{id rating userRating user{id name}media{id title{userPreferred}}mediaRecommendation{id title{userPreferred}}}";

const ReviewFragment = "fragment ReviewFragment on Review{id userId mediaId mediaType summary body rating ratingAmount score private siteUrl createdAt updatedAt userRating user{id name}media{id title{userPreferred}}}";

const ScoreDistributionFragment = "fragment ScoreDistributionFragment on ScoreDistribution{score amount}";

const StaffBasicFragment = "fragment StaffBasicFragment on Staff{id name{...StaffNameFragment}image{...StaffImageFragment}description primaryOccupations gender bloodType homeTown languageV2 yearsActive favourites isFavourite isFavouriteBlocked dateOfBirth{...DateFragment}dateOfDeath{...DateFragment}age siteUrl}";

const StaffFragment = "fragment StaffFragment on Staff{...StaffBasicFragment}";

const StaffImageFragment = "fragment StaffImageFragment on StaffImage{large medium}";

const StaffNameFragment = "fragment StaffNameFragment on StaffName{full native first middle last userPreferred}";

const StatusDistributionFragment = "fragment StatusDistributionFragment on StatusDistribution{status amount}";

const StudioFragment = "fragment StudioFragment on Studio{...StudioNodeFragment media{pageInfo{total perPage currentPage lastPage hasNextPage}}}";

const StudioNodeFragment = "fragment StudioNodeFragment on Studio{id name isAnimationStudio favourites isFavourite siteUrl}";

const TitleFragment = "fragment TitleFragment on MediaTitle{romaji english native userPreferred}";

const UserAvatarFragment = "fragment UserAvatarFragment on UserAvatar{large medium}";

const UserBasicFragment = "fragment UserBasicFragment on User{id name avatar{...UserAvatarFragment}about bannerImage donatorTier donatorBadge isFollowing isFollower isBlocked createdAt updatedAt unreadNotificationCount bans moderatorRoles moderatorStatus options{...UserOptionsFragment}mediaListOptions{...UserMediaListOptionsFragment}favourites{...UserFavouritesFragment}statistics{...UserStatisticsFragment}siteUrl stats{watchedTime chaptersRead}previousNames{name createdAt updatedAt}}";

const UserFavouritesFragment = "fragment UserFavouritesFragment on Favourites{anime{nodes{id title{romaji}}}manga{nodes{id title{romaji}}}characters{nodes{id name{full}}}staff{nodes{id name{full}}}studios{nodes{id name}}}";

const UserFragment = "fragment UserFragment on User{...UserBasicFragment}";

const UserMediaListOptionsFragment = "fragment UserMediaListOptionsFragment on MediaListOptions{scoreFormat rowOrder useLegacyLists animeList{sectionOrder splitCompletedSectionByFormat customLists advancedScoring advancedScoringEnabled}mangaList{sectionOrder splitCompletedSectionByFormat customLists advancedScoring advancedScoringEnabled}sharedTheme sharedThemeEnabled}";

const UserOptionsFragment = "fragment UserOptionsFragment on UserOptions{titleLanguage displayAdultContent airingNotifications profileColor notificationOptions{type enabled}timezone activityMergeTime staffNameLanguage restrictMessagesToFollowing disabledListActivity{disabled type}}";

const UserStatisticsFragment = "fragment UserStatisticsFragment on UserStatisticTypes{anime{count meanScore standardDeviation minutesWatched episodesWatched chaptersRead volumesRead scores{score count meanScore minutesWatched}lengths{length count meanScore minutesWatched}formats{format count meanScore minutesWatched}statuses{status count meanScore minutesWatched}releaseYears{releaseYear count meanScore minutesWatched}startYears{startYear count meanScore minutesWatched}genres{genre count meanScore minutesWatched}tags{tag{name}count meanScore minutesWatched}countries{country count meanScore minutesWatched}voiceActors{count meanScore minutesWatched voiceActor{id name{full}}characterIds mediaIds}staff{count meanScore minutesWatched staff{id name{full}}mediaIds}studios{count meanScore minutesWatched studio{id name}mediaIds}}manga{count meanScore standardDeviation chaptersRead volumesRead scores{score count meanScore chaptersRead}lengths{length count meanScore chaptersRead}formats{format count meanScore chaptersRead}statuses{status count meanScore chaptersRead}releaseYears{releaseYear count meanScore chaptersRead}startYears{startYear count meanScore chaptersRead}genres{genre count meanScore chaptersRead}tags{tag{name}count meanScore chaptersRead}countries{country count meanScore chaptersRead}staff{count meanScore chaptersRead staff{id name{full}}mediaIds}studios{count meanScore chaptersRead studio{id name}mediaIds}}}";

export type CharactersBirthdayTodaySelect = { Page: { pageInfo?: PageInfoSelect; characters: CharacterSelect } };
export const CharactersBirthdayTodayDocument = /*#__PURE__*/ new AniListDocument<CharactersBirthdayTodayQuery, CharactersBirthdayTodayQueryVariables, Query>({ open: "query CharactersBirthdayToday($page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "characters(isBirthday:true)", body: "{...CharacterFragment}", fragments: [CharacterFragment, CharacterBasicFragment, CharacterNameFragment, CharacterImageFragment, DateFragment] });

export type DeleteActivitySelect = { DeleteActivity: DeletedSelect };
export const DeleteActivityDocument = /*#__PURE__*/ new AniListDocument<DeleteActivityMutation, DeleteActivityMutationVariables, Mutation>({ open: "mutation DeleteActivity($id:Int){DeleteActivity(id:$id)", body: "{deleted}" });

export type DeleteActivityReplySelect = { DeleteActivityReply: DeletedSelect };
export const DeleteActivityReplyDocument = /*#__PURE__*/ new AniListDocument<DeleteActivityReplyMutation, DeleteActivityReplyMutationVariables, Mutation>({ open: "mutation DeleteActivityReply($id:Int){DeleteActivityReply(id:$id)", body: "{deleted}" });

export type DeleteCustomListSelect = { DeleteCustomList: DeletedSelect };
export const DeleteCustomListDocument = /*#__PURE__*/ new AniListDocument<DeleteCustomListMutation, DeleteCustomListMutationVariables, Mutation>({ open: "mutation DeleteCustomList($customList:String$type:MediaType){DeleteCustomList(customList:$customList type:$type)", body: "{deleted}" });

export type DeleteMediaListEntrySelect = { DeleteMediaListEntry: DeletedSelect };
export const DeleteMediaListEntryDocument = /*#__PURE__*/ new AniListDocument<DeleteMediaListEntryMutation, DeleteMediaListEntryMutationVariables, Mutation>({ open: "mutation DeleteMediaListEntry($id:Int!){DeleteMediaListEntry(id:$id)", body: "{deleted}" });

export type DeleteReviewSelect = { DeleteReview: DeletedSelect };
export const DeleteReviewDocument = /*#__PURE__*/ new AniListDocument<DeleteReviewMutation, DeleteReviewMutationVariables, Mutation>({ open: "mutation DeleteReview($id:Int){DeleteReview(id:$id)", body: "{deleted}" });

export type DeleteThreadSelect = { DeleteThread: DeletedSelect };
export const DeleteThreadDocument = /*#__PURE__*/ new AniListDocument<DeleteThreadMutation, DeleteThreadMutationVariables, Mutation>({ open: "mutation DeleteThread($id:Int){DeleteThread(id:$id)", body: "{deleted}" });

export type DeleteThreadCommentSelect = { DeleteThreadComment: DeletedSelect };
export const DeleteThreadCommentDocument = /*#__PURE__*/ new AniListDocument<DeleteThreadCommentMutation, DeleteThreadCommentMutationVariables, Mutation>({ open: "mutation DeleteThreadComment($id:Int){DeleteThreadComment(id:$id)", body: "{deleted}" });

export type GetActivitiesSelect = { Page: { pageInfo?: PageInfoSelect; activities: ActivityUnionSelect } };
export const GetActivitiesDocument = /*#__PURE__*/ new AniListDocument<GetActivitiesQuery, GetActivitiesQueryVariables, Query>({ open: "query GetActivities($userId:Int$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "activities(userId:$userId sort:ID_DESC)", body: "{__typename ...on TextActivity{id type userId createdAt text}...on ListActivity{id type userId createdAt status progress}...on MessageActivity{id type messengerId createdAt message}}" });

export type GetActivitySelect = { Activity: ActivityUnionSelect };
export const GetActivityDocument = /*#__PURE__*/ new AniListDocument<GetActivityQuery, GetActivityQueryVariables, Query>({ open: "query GetActivity($id:Int!){Activity(id:$id)", body: "{__typename ...on TextActivity{id type userId createdAt text}...on ListActivity{id type userId createdAt status progress}...on MessageActivity{id type messengerId createdAt message}}" });

export type GetActivityRepliesSelect = { Page: { pageInfo?: PageInfoSelect; activityReplies: ActivityReplySelect } };
export const GetActivityRepliesDocument = /*#__PURE__*/ new AniListDocument<GetActivityRepliesQuery, GetActivityRepliesQueryVariables, Query>({ open: "query GetActivityReplies($activityId:Int$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "activityReplies(activityId:$activityId)", body: "{id activityId userId text createdAt likeCount isLiked user{id name}}" });

export type GetActivityReplySelect = { ActivityReply: ActivityReplySelect };
export const GetActivityReplyDocument = /*#__PURE__*/ new AniListDocument<GetActivityReplyQuery, GetActivityReplyQueryVariables, Query>({ open: "query GetActivityReply($id:Int!){ActivityReply(id:$id)", body: "{id activityId userId text createdAt likeCount isLiked user{id name}}" });

export type GetAiringScheduleSelect = { AiringSchedule: AiringScheduleSelect };
export const GetAiringScheduleDocument = /*#__PURE__*/ new AniListDocument<GetAiringScheduleQuery, GetAiringScheduleQueryVariables, Query>({ open: "query GetAiringSchedule($id:Int!){AiringSchedule(id:$id)", body: "{...AiringScheduleFragment}", fragments: [AiringScheduleFragment] });

export type GetAiringSchedulesByMediaSelect = { Page: { pageInfo?: PageInfoSelect; airingSchedules: AiringScheduleSelect } };
export const GetAiringSchedulesByMediaDocument = /*#__PURE__*/ new AniListDocument<GetAiringSchedulesByMediaQuery, GetAiringSchedulesByMediaQueryVariables, Query>({ open: "query GetAiringSchedulesByMedia($mediaId:Int$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "airingSchedules(mediaId:$mediaId)", body: "{...AiringScheduleFragment}", fragments: [AiringScheduleFragment] });

export type GetAnimeBrowseSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetAnimeBrowseDocument = /*#__PURE__*/ new AniListDocument<GetAnimeBrowseQuery, GetAnimeBrowseQueryVariables, Query>({ open: "query GetAnimeBrowse($genre:String$format:MediaFormat$status:MediaStatus$seasonYear:Int$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "media(genre:$genre format:$format status:$status seasonYear:$seasonYear type:ANIME sort:POPULARITY_DESC isAdult:false)", body: "{id title{english romaji native userPreferred}coverImage{extraLarge large}bannerImage genres format status seasonYear averageScore episodes}" });

export type GetAnimeByIdSelect = { Media: MediaSelect };
export const GetAnimeByIdDocument = /*#__PURE__*/ new AniListDocument<GetAnimeByIdQuery, GetAnimeByIdQueryVariables, Query>({ open: "query GetAnimeById($id:Int!){Media(id:$id type:ANIME)", body: "{...MediaDetailedFragment nextAiringEpisode{...AiringScheduleFragment}characters{edges{role node{...CharacterFragment}}}staff{edges{role node{...StaffFragment}}}studios{edges{node{...StudioFragment}}}}", fragments: [MediaDetailedFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagFragment, MediaRankFragment, MediaExternalLinkFragment, MediaStatsFragment, ScoreDistributionFragment, StatusDistributionFragment, MediaTrailerFragment, AiringScheduleFragment, CharacterFragment, CharacterBasicFragment, CharacterNameFragment, CharacterImageFragment, StaffFragment, StaffBasicFragment, StaffNameFragment, StaffImageFragment, StudioFragment, StudioNodeFragment] });

export type GetAnimeByTitleSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetAnimeByTitleDocument = /*#__PURE__*/ new AniListDocument<GetAnimeByTitleQuery, GetAnimeByTitleQueryVariables, Query>({ open: "query GetAnimeByTitle($title:String!$page:Int=1$perPage:Int=1){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(search:$title type:ANIME)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetAnimeCharactersSelect = { Media: MediaSelect };
export const GetAnimeCharactersDocument = /*#__PURE__*/ new AniListDocument<GetAnimeCharactersQuery, GetAnimeCharactersQueryVariables, Query>({ open: "query GetAnimeCharacters($id:Int){Media(id:$id type:ANIME)", body: "{characters{edges{role node{...CharacterFragment}}}}", fragments: [CharacterFragment, CharacterBasicFragment, CharacterNameFragment, CharacterImageFragment, DateFragment] });

export type GetAnimeListByGenreSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetAnimeListByGenreDocument = /*#__PURE__*/ new AniListDocument<GetAnimeListByGenreQuery, GetAnimeListByGenreQueryVariables, Query>({ open: "query GetAnimeListByGenre($genre:String!$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage}", list: "media(genre:$genre type:ANIME)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetAnimePopularSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetAnimePopularDocument = /*#__PURE__*/ new AniListDocument<GetAnimePopularQuery, GetAnimePopularQueryVariables, Query>({ open: "query GetAnimePopular($page:Int=1$perPage:Int=20){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(sort:POPULARITY_DESC type:ANIME)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetAnimeRecommendationsSelect = { Media: MediaSelect };
export const GetAnimeRecommendationsDocument = /*#__PURE__*/ new AniListDocument<GetAnimeRecommendationsQuery, GetAnimeRecommendationsQueryVariables, Query>({ open: "query GetAnimeRecommendations($id:Int){Media(id:$id type:ANIME)", body: "{recommendations{edges{node{rating mediaRecommendation{...MediaFragment}media{...MediaFragment}}}}}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetAnimeRelationsSelect = { Media: MediaSelect };
export const GetAnimeRelationsDocument = /*#__PURE__*/ new AniListDocument<GetAnimeRelationsQuery, GetAnimeRelationsQueryVariables, Query>({ open: "query GetAnimeRelations($id:Int){Media(id:$id type:ANIME)", body: "{relations{edges{relationType node{...MediaFragment}}}}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetAnimeStaffSelect = { Media: MediaSelect };
export const GetAnimeStaffDocument = /*#__PURE__*/ new AniListDocument<GetAnimeStaffQuery, GetAnimeStaffQueryVariables, Query>({ open: "query GetAnimeStaff($id:Int){Media(id:$id type:ANIME)", body: "{staff{edges{role node{...StaffFragment}}}}", fragments: [StaffFragment, StaffBasicFragment, StaffNameFragment, StaffImageFragment, DateFragment] });

export type GetAnimeTrendingSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetAnimeTrendingDocument = /*#__PURE__*/ new AniListDocument<GetAnimeTrendingQuery, GetAnimeTrendingQueryVariables, Query>({ open: "query GetAnimeTrending($page:Int=1$perPage:Int=20){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(sort:TRENDING_DESC type:ANIME)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetCharacterByIdSelect = { Character: CharacterSelect };
export const GetCharacterByIdDocument = /*#__PURE__*/ new AniListDocument<GetCharacterByIdQuery, GetCharacterByIdQueryVariables, Query>({ open: "query GetCharacterById($id:Int!){Character(id:$id)", body: "{...CharacterFragment isFavourite favourites media{nodes{id title{romaji english native userPreferred}type}}}", fragments: [CharacterFragment, CharacterBasicFragment, CharacterNameFragment, CharacterImageFragment, DateFragment] });

export type GetFollowersSelect = { Page: { pageInfo?: PageInfoSelect; followers: UserSelect } };
export const GetFollowersDocument = /*#__PURE__*/ new AniListDocument<GetFollowersQuery, GetFollowersQueryVariables, Query>({ open: "query GetFollowers($userId:Int!$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "followers(userId:$userId)", body: "{id name siteUrl}" });

export type GetFollowingSelect = { Page: { pageInfo?: PageInfoSelect; following: UserSelect } };
export const GetFollowingDocument = /*#__PURE__*/ new AniListDocument<GetFollowingQuery, GetFollowingQueryVariables, Query>({ open: "query GetFollowing($userId:Int!$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "following(userId:$userId)", body: "{id name siteUrl}" });

export const GetGenresDocument = /*#__PURE__*/ new AniListDocument<GetGenresQuery, GetGenresQueryVariables>({ open: "query GetGenres{GenreCollection" });

export type GetMangaBrowseSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetMangaBrowseDocument = /*#__PURE__*/ new AniListDocument<GetMangaBrowseQuery, GetMangaBrowseQueryVariables, Query>({ open: "query GetMangaBrowse($genre:String$format:MediaFormat$status:MediaStatus$startDate:FuzzyDateInt$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "media(genre:$genre format:$format status:$status startDate:$startDate type:MANGA sort:POPULARITY_DESC isAdult:false)", body: "{id title{english romaji native userPreferred}coverImage{extraLarge large}bannerImage genres format status startDate{year}averageScore chapters volumes}" });

export type GetMangaByIdSelect = { Media: MediaSelect };
export const GetMangaByIdDocument = /*#__PURE__*/ new AniListDocument<GetMangaByIdQuery, GetMangaByIdQueryVariables, Query>({ open: "query GetMangaById($id:Int!){Media(id:$id type:MANGA)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMangaByTitleSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetMangaByTitleDocument = /*#__PURE__*/ new AniListDocument<GetMangaByTitleQuery, GetMangaByTitleQueryVariables, Query>({ open: "query GetMangaByTitle($title:String!$page:Int=1$perPage:Int=1){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(search:$title type:MANGA)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMangaCharactersSelect = { Media: MediaSelect };
export const GetMangaCharactersDocument = /*#__PURE__*/ new AniListDocument<GetMangaCharactersQuery, GetMangaCharactersQueryVariables, Query>({ open: "query GetMangaCharacters($id:Int){Media(id:$id type:MANGA)", body: "{characters{edges{role node{...CharacterFragment}}}}", fragments: [CharacterFragment, CharacterBasicFragment, CharacterNameFragment, CharacterImageFragment, DateFragment] });

export type GetMangaListByGenreSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetMangaListByGenreDocument = /*#__PURE__*/ new AniListDocument<GetMangaListByGenreQuery, GetMangaListByGenreQueryVariables, Query>({ open: "query GetMangaListByGenre($genre:String$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage}", list: "media(genre:$genre type:MANGA)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMangaPopularSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetMangaPopularDocument = /*#__PURE__*/ new AniListDocument<GetMangaPopularQuery, GetMangaPopularQueryVariables, Query>({ open: "query GetMangaPopular($page:Int=1$perPage:Int=20){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(sort:POPULARITY_DESC type:MANGA)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMangaRecommendationsSelect = { Media: MediaSelect };
export const GetMangaRecommendationsDocument = /*#__PURE__*/ new AniListDocument<GetMangaRecommendationsQuery, GetMangaRecommendationsQueryVariables, Query>({ open: "query GetMangaRecommendations($id:Int){Media(id:$id type:MANGA)", body: "{recommendations{edges{node{rating mediaRecommendation{...MediaFragment}media{...MediaFragment}}}}}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMangaRelationsSelect = { Media: MediaSelect };
export const GetMangaRelationsDocument = /*#__PURE__*/ new AniListDocument<GetMangaRelationsQuery, GetMangaRelationsQueryVariables, Query>({ open: "query GetMangaRelations($id:Int){Media(id:$id type:MANGA)", body: "{relations{edges{relationType node{...MediaFragment}}}}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMangaStaffSelect = { Media: MediaSelect };
export const GetMangaStaffDocument = /*#__PURE__*/ new AniListDocument<GetMangaStaffQuery, GetMangaStaffQueryVariables, Query>({ open: "query GetMangaStaff($id:Int){Media(id:$id type:MANGA)", body: "{staff{edges{role node{...StaffFragment}}}}", fragments: [StaffFragment, StaffBasicFragment, StaffNameFragment, StaffImageFragment, DateFragment] });

export type GetMangaTrendingSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetMangaTrendingDocument = /*#__PURE__*/ new AniListDocument<GetMangaTrendingQuery, GetMangaTrendingQueryVariables, Query>({ open: "query GetMangaTrending($page:Int=1$perPage:Int=20){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(sort:TRENDING_DESC type:MANGA)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMarkdownSelect = { Markdown: ParsedMarkdownSelect };
export const GetMarkdownDocument = /*#__PURE__*/ new AniListDocument<GetMarkdownQuery, GetMarkdownQueryVariables, Query>({ open: "query GetMarkdown($markdown:String!){Markdown(markdown:$markdown)", body: "{html}" });

export type GetMediaByIdSelect = { Media: MediaSelect };
export const GetMediaByIdDocument = /*#__PURE__*/ new AniListDocument<GetMediaByIdQuery, GetMediaByIdQueryVariables, Query>({ open: "query GetMediaById($id:Int!){Media(id:$id)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMediaByIdsSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetMediaByIdsDocument = /*#__PURE__*/ new AniListDocument<GetMediaByIdsQuery, GetMediaByIdsQueryVariables, Query>({ open: "query GetMediaByIds($ids:[Int]$page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage}", list: "media(id_in:$ids)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type GetMediaListSelect = { MediaList: MediaListSelect };
export const GetMediaListDocument = /*#__PURE__*/ new AniListDocument<GetMediaListQuery, GetMediaListQueryVariables, Query>({ open: "query GetMediaList($id:Int){MediaList(id:$id)", body: "{...MediaListFragment}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetMediaListByUserSelect = { MediaListCollection: MediaListCollectionSelect };
export const GetMediaListByUserDocument = /*#__PURE__*/ new AniListDocument<GetMediaListByUserQuery, GetMediaListByUserQueryVariables, Query>({ open: "query GetMediaListByUser($userId:Int$mediaType:MediaType$status:MediaListStatus){MediaListCollection(userId:$userId type:$mediaType status:$status)", body: "{lists{name status isCustomList isSplitCompletedList entries{...MediaListFragment}}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetMediaListByUserByUsernameSelect = { MediaListCollection: MediaListCollectionSelect };
export const GetMediaListByUserByUsernameDocument = /*#__PURE__*/ new AniListDocument<GetMediaListByUserByUsernameQuery, GetMediaListByUserByUsernameQueryVariables, Query>({ open: "query GetMediaListByUserByUsername($userName:String$mediaType:MediaType$status:MediaListStatus){MediaListCollection(userName:$userName type:$mediaType status:$status)", body: "{lists{name status isCustomList isSplitCompletedList entries{...MediaListFragment}}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetMediaListEntrySelect = { Media: MediaSelect };
export const GetMediaListEntryDocument = /*#__PURE__*/ new AniListDocument<GetMediaListEntryQuery, GetMediaListEntryQueryVariables, Query>({ open: "query GetMediaListEntry($mediaId:Int!){Viewer{id}Media(id:$mediaId)", body: "{mediaListEntry{...MediaListFragment}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetMediaReviewsSelect = { Page: { pageInfo?: PageInfoSelect; reviews: ReviewSelect } };
export const GetMediaReviewsDocument = /*#__PURE__*/ new AniListDocument<GetMediaReviewsQuery, GetMediaReviewsQueryVariables, Query>({ open: "query GetMediaReviews($mediaId:Int$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "reviews(mediaId:$mediaId)", body: "{...ReviewFragment}", fragments: [ReviewFragment] });

export type GetMediaTagsSelect = { MediaTagCollection: MediaTagSelect };
export const GetMediaTagsDocument = /*#__PURE__*/ new AniListDocument<GetMediaTagsQuery, GetMediaTagsQueryVariables, Query>({ open: "query GetMediaTags($status:Int){MediaTagCollection(status:$status)", body: "{...MediaTagFragment}", fragments: [MediaTagFragment] });

export type GetNotificationsSelect = { Page: { pageInfo?: PageInfoSelect; notifications: NotificationUnionSelect } };
export const GetNotificationsDocument = /*#__PURE__*/ new AniListDocument<GetNotificationsQuery, GetNotificationsQueryVariables, Query>({ open: "query GetNotifications($page:Int=1$perPage:Int=25$resetNotificationCount:Boolean=false){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "notifications(resetNotificationCount:$resetNotificationCount)", body: "{__typename ...on ActivityLikeNotification{id type createdAt}...on ActivityMentionNotification{id type createdAt}...on ActivityMessageNotification{id type createdAt}...on ActivityReplyLikeNotification{id type createdAt}...on ActivityReplyNotification{id type createdAt}...on ActivityReplySubscribedNotification{id type createdAt}...on AiringNotification{id type createdAt}...on CharacterSubmissionUpdateNotification{id type createdAt}...on FollowRequestAcceptedNotification{id type createdAt}...on FollowRequestNotification{id type createdAt}...on FollowingNotification{id type createdAt}...on MediaDataChangeNotification{id type createdAt}...on MediaDeletionNotification{id type createdAt}...on MediaMergeNotification{id type createdAt}...on MediaSubmissionUpdateNotification{id type createdAt}...on RelatedMediaAdditionNotification{id type createdAt}...on StaffSubmissionUpdateNotification{id type createdAt}...on ThreadCommentLikeNotification{id type createdAt}...on ThreadCommentMentionNotification{id type createdAt}...on ThreadCommentReplyNotification{id type createdAt}...on ThreadCommentSubscribedNotification{id type createdAt}...on ThreadLikeNotification{id type createdAt}}" });

export type GetRecommendationsPageSelect = { Page: { pageInfo?: PageInfoSelect; recommendations: RecommendationSelect } };
export const GetRecommendationsPageDocument = /*#__PURE__*/ new AniListDocument<GetRecommendationsPageQuery, GetRecommendationsPageQueryVariables, Query>({ open: "query GetRecommendationsPage($mediaId:Int$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "recommendations(mediaId:$mediaId)", body: "{...RecommendationFragment}", fragments: [RecommendationFragment] });

export type GetSeasonalAnimeSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const GetSeasonalAnimeDocument = /*#__PURE__*/ new AniListDocument<GetSeasonalAnimeQuery, GetSeasonalAnimeQueryVariables, Query>({ open: "query GetSeasonalAnime($season:MediaSeason$seasonYear:Int$page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(season:$season seasonYear:$seasonYear type:ANIME sort:POPULARITY_DESC isAdult:false)", body: "{id title{english romaji native userPreferred}coverImage{extraLarge large}bannerImage genres seasonYear season}" });

export type GetSiteStatisticsSelect = { SiteStatistics: SiteStatisticsSelect };
export const GetSiteStatisticsDocument = /*#__PURE__*/ new AniListDocument<GetSiteStatisticsQuery, GetSiteStatisticsQueryVariables, Query>({ open: "query GetSiteStatistics{SiteStatistics", body: "{users{nodes{count date change}}anime{nodes{count date change}}manga{nodes{count date change}}characters{nodes{count date change}}staff{nodes{count date change}}studios{nodes{count date change}}reviews{nodes{count date change}}}" });

export type GetStaffByIdSelect = { Staff: StaffSelect };
export const GetStaffByIdDocument = /*#__PURE__*/ new AniListDocument<GetStaffByIdQuery, GetStaffByIdQueryVariables, Query>({ open: "query GetStaffById($id:Int!){Staff(id:$id)", body: "{...StaffFragment isFavourite favourites staffMedia{nodes{id title{romaji english native userPreferred}type}}characters{nodes{...CharacterFragment}}characterMedia{nodes{id title{romaji english native userPreferred}type}}}", fragments: [StaffFragment, StaffBasicFragment, StaffNameFragment, StaffImageFragment, DateFragment, CharacterFragment, CharacterBasicFragment, CharacterNameFragment, CharacterImageFragment] });

export type GetStudioByIdSelect = { Studio: StudioSelect };
export const GetStudioByIdDocument = /*#__PURE__*/ new AniListDocument<GetStudioByIdQuery, GetStudioByIdQueryVariables, Query>({ open: "query GetStudioById($id:Int!){Studio(id:$id)", body: "{...StudioFragment}", fragments: [StudioFragment, StudioNodeFragment] });

export type GetThreadSelect = { Thread: ThreadSelect };
export const GetThreadDocument = /*#__PURE__*/ new AniListDocument<GetThreadQuery, GetThreadQueryVariables, Query>({ open: "query GetThread($id:Int!){Thread(id:$id)", body: "{id title body userId createdAt updatedAt replyCount viewCount likeCount isLocked isSticky isSubscribed user{id name}}" });

export type GetThreadCommentSelect = { ThreadComment: ThreadCommentSelect };
export const GetThreadCommentDocument = /*#__PURE__*/ new AniListDocument<GetThreadCommentQuery, GetThreadCommentQueryVariables, Query>({ open: "query GetThreadComment($id:Int!){ThreadComment(id:$id)", body: "{id threadId userId comment createdAt updatedAt likeCount isLiked user{id name}}" });

export type GetThreadCommentsSelect = { Page: { pageInfo?: PageInfoSelect; threadComments: ThreadCommentSelect } };
export const GetThreadCommentsDocument = /*#__PURE__*/ new AniListDocument<GetThreadCommentsQuery, GetThreadCommentsQueryVariables, Query>({ open: "query GetThreadComments($threadId:Int$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "threadComments(threadId:$threadId)", body: "{id threadId userId comment createdAt updatedAt likeCount isLiked user{id name}}" });

export type GetThreadsSelect = { Page: { pageInfo?: PageInfoSelect; threads: ThreadSelect } };
export const GetThreadsDocument = /*#__PURE__*/ new AniListDocument<GetThreadsQuery, GetThreadsQueryVariables, Query>({ open: "query GetThreads($search:String$userId:Int$page:Int=1$perPage:Int=25){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "threads(search:$search userId:$userId sort:ID_DESC)", body: "{id title body userId createdAt updatedAt replyCount viewCount likeCount isLocked isSticky isSubscribed user{id name}}" });

export type GetUserAnimeListSelect = { MediaListCollection: MediaListCollectionSelect };
export const GetUserAnimeListDocument = /*#__PURE__*/ new AniListDocument<GetUserAnimeListQuery, GetUserAnimeListQueryVariables, Query>({ open: "query GetUserAnimeList($userId:Int$status:MediaListStatus){MediaListCollection(userId:$userId type:ANIME status:$status)", body: "{lists{name status isCustomList isSplitCompletedList entries{...MediaListFragment}}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetUserAnimeListByUsernameSelect = { MediaListCollection: MediaListCollectionSelect };
export const GetUserAnimeListByUsernameDocument = /*#__PURE__*/ new AniListDocument<GetUserAnimeListByUsernameQuery, GetUserAnimeListByUsernameQueryVariables, Query>({ open: "query GetUserAnimeListByUsername($userName:String$status:MediaListStatus){MediaListCollection(userName:$userName type:ANIME status:$status)", body: "{lists{name status isCustomList isSplitCompletedList entries{...MediaListFragment}}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetUserInfoSelect = { User: UserSelect };
export const GetUserInfoDocument = /*#__PURE__*/ new AniListDocument<GetUserInfoQuery, GetUserInfoQueryVariables, Query>({ open: "query GetUserInfo($id:Int){User(id:$id)", body: "{...UserFragment}", fragments: [UserFragment, UserBasicFragment, UserAvatarFragment, UserOptionsFragment, UserMediaListOptionsFragment, UserFavouritesFragment, UserStatisticsFragment] });

export type GetUserInfoByUsernameSelect = { User: UserSelect };
export const GetUserInfoByUsernameDocument = /*#__PURE__*/ new AniListDocument<GetUserInfoByUsernameQuery, GetUserInfoByUsernameQueryVariables, Query>({ open: "query GetUserInfoByUsername($userName:String){User(name:$userName)", body: "{...UserFragment}", fragments: [UserFragment, UserBasicFragment, UserAvatarFragment, UserOptionsFragment, UserMediaListOptionsFragment, UserFavouritesFragment, UserStatisticsFragment] });

export type GetUserListSelect = { Page: { pageInfo?: PageInfoSelect; users: UserSelect } };
export const GetUserListDocument = /*#__PURE__*/ new AniListDocument<GetUserListQuery, GetUserListQueryVariables, Query>({ open: "query GetUserList($page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "users", body: "{...UserFragment}", fragments: [UserFragment, UserBasicFragment, UserAvatarFragment, UserOptionsFragment, UserMediaListOptionsFragment, UserFavouritesFragment, UserStatisticsFragment] });

export type GetUserMangaListSelect = { MediaListCollection: MediaListCollectionSelect };
export const GetUserMangaListDocument = /*#__PURE__*/ new AniListDocument<GetUserMangaListQuery, GetUserMangaListQueryVariables, Query>({ open: "query GetUserMangaList($userId:Int$status:MediaListStatus){MediaListCollection(userId:$userId type:MANGA status:$status)", body: "{lists{name status isCustomList isSplitCompletedList entries{...MediaListFragment}}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetUserMangaListByUsernameSelect = { MediaListCollection: MediaListCollectionSelect };
export const GetUserMangaListByUsernameDocument = /*#__PURE__*/ new AniListDocument<GetUserMangaListByUsernameQuery, GetUserMangaListByUsernameQueryVariables, Query>({ open: "query GetUserMangaListByUsername($userName:String$status:MediaListStatus){MediaListCollection(userName:$userName type:MANGA status:$status)", body: "{lists{name status isCustomList isSplitCompletedList entries{...MediaListFragment}}}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type GetUserReviewsSelect = { Page: { pageInfo?: PageInfoSelect; reviews: ReviewSelect } };
export const GetUserReviewsDocument = /*#__PURE__*/ new AniListDocument<GetUserReviewsQuery, GetUserReviewsQueryVariables, Query>({ open: "query GetUserReviews($userId:Int$page:Int=1$perPage:Int=10){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage total}", list: "reviews(userId:$userId)", body: "{...ReviewFragment}", fragments: [ReviewFragment] });

export type GetUserStatisticsSelect = { User: UserSelect };
export const GetUserStatisticsDocument = /*#__PURE__*/ new AniListDocument<GetUserStatisticsQuery, GetUserStatisticsQueryVariables, Query>({ open: "query GetUserStatistics($id:Int){User(id:$id)", body: "{statistics{anime{count meanScore minutesWatched episodesWatched standardDeviation genres(limit:10 sort:COUNT_DESC){genre count meanScore minutesWatched}tags(limit:10 sort:COUNT_DESC){tag{id name}count meanScore minutesWatched}statuses{status count meanScore minutesWatched}formats{format count meanScore minutesWatched}releaseYears{releaseYear count meanScore minutesWatched}}manga{count meanScore chaptersRead volumesRead standardDeviation genres(limit:10 sort:COUNT_DESC){genre count meanScore chaptersRead}tags(limit:10 sort:COUNT_DESC){tag{id name}count meanScore chaptersRead}statuses{status count meanScore chaptersRead}formats{format count meanScore chaptersRead}}}}" });

export type GetUserStatisticsByUsernameSelect = { User: UserSelect };
export const GetUserStatisticsByUsernameDocument = /*#__PURE__*/ new AniListDocument<GetUserStatisticsByUsernameQuery, GetUserStatisticsByUsernameQueryVariables, Query>({ open: "query GetUserStatisticsByUsername($userName:String){User(name:$userName)", body: "{statistics{anime{count meanScore minutesWatched episodesWatched standardDeviation genres(limit:10 sort:COUNT_DESC){genre count meanScore minutesWatched}tags(limit:10 sort:COUNT_DESC){tag{id name}count meanScore minutesWatched}statuses{status count meanScore minutesWatched}formats{format count meanScore minutesWatched}releaseYears{releaseYear count meanScore minutesWatched}}manga{count meanScore chaptersRead volumesRead standardDeviation genres(limit:10 sort:COUNT_DESC){genre count meanScore chaptersRead}tags(limit:10 sort:COUNT_DESC){tag{id name}count meanScore chaptersRead}statuses{status count meanScore chaptersRead}formats{format count meanScore chaptersRead}}}}" });

export type GetViewerSelect = { Viewer: UserSelect };
export const GetViewerDocument = /*#__PURE__*/ new AniListDocument<GetViewerQuery, GetViewerQueryVariables, Query>({ open: "query GetViewer{Viewer", body: "{...UserFragment}", fragments: [UserFragment, UserBasicFragment, UserAvatarFragment, UserOptionsFragment, UserMediaListOptionsFragment, UserFavouritesFragment, UserStatisticsFragment] });

export type GetViewerStatisticsSelect = { Viewer: UserSelect };
export const GetViewerStatisticsDocument = /*#__PURE__*/ new AniListDocument<GetViewerStatisticsQuery, GetViewerStatisticsQueryVariables, Query>({ open: "query GetViewerStatistics{Viewer", body: "{statistics{...UserStatisticsFragment}}", fragments: [UserStatisticsFragment] });

export type RateReviewSelect = { RateReview: ReviewSelect };
export const RateReviewDocument = /*#__PURE__*/ new AniListDocument<RateReviewMutation, RateReviewMutationVariables, Mutation>({ open: "mutation RateReview($reviewId:Int$rating:ReviewRating){RateReview(reviewId:$reviewId rating:$rating)", body: "{...ReviewFragment}", fragments: [ReviewFragment] });

export type SaveActivityReplySelect = { SaveActivityReply: ActivityReplySelect };
export const SaveActivityReplyDocument = /*#__PURE__*/ new AniListDocument<SaveActivityReplyMutation, SaveActivityReplyMutationVariables, Mutation>({ open: "mutation SaveActivityReply($id:Int$activityId:Int$text:String$asMod:Boolean){SaveActivityReply(id:$id activityId:$activityId text:$text asMod:$asMod)", body: "{id activityId userId text createdAt likeCount isLiked user{id name}}" });

export type SaveMediaListEntrySelect = { SaveMediaListEntry: MediaListSelect };
export const SaveMediaListEntryDocument = /*#__PURE__*/ new AniListDocument<SaveMediaListEntryMutation, SaveMediaListEntryMutationVariables, Mutation>({ open: "mutation SaveMediaListEntry($mediaId:Int$id:Int$status:MediaListStatus$score:Float$scoreRaw:Int$progress:Int$progressVolumes:Int$repeat:Int$private:Boolean$notes:String$startedAt:FuzzyDateInput$completedAt:FuzzyDateInput$advancedScores:[Float]$customLists:[String]$hiddenFromStatusLists:Boolean$priority:Int){SaveMediaListEntry(mediaId:$mediaId id:$id status:$status score:$score scoreRaw:$scoreRaw progress:$progress progressVolumes:$progressVolumes repeat:$repeat private:$private notes:$notes startedAt:$startedAt completedAt:$completedAt advancedScores:$advancedScores customLists:$customLists hiddenFromStatusLists:$hiddenFromStatusLists priority:$priority)", body: "{...MediaListFragment}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });

export type SaveMessageActivitySelect = { SaveMessageActivity: MessageActivitySelect };
export const SaveMessageActivityDocument = /*#__PURE__*/ new AniListDocument<SaveMessageActivityMutation, SaveMessageActivityMutationVariables, Mutation>({ open: "mutation SaveMessageActivity($id:Int$message:String$recipientId:Int$private:Boolean$locked:Boolean$asMod:Boolean){SaveMessageActivity(id:$id message:$message recipientId:$recipientId private:$private locked:$locked asMod:$asMod)", body: "{id type messengerId createdAt message isLiked isLocked likeCount siteUrl}" });

export type SaveRecommendationSelect = { SaveRecommendation: RecommendationSelect };
export const SaveRecommendationDocument = /*#__PURE__*/ new AniListDocument<SaveRecommendationMutation, SaveRecommendationMutationVariables, Mutation>({ open: "mutation SaveRecommendation($mediaId:Int$mediaRecommendationId:Int$rating:RecommendationRating){SaveRecommendation(mediaId:$mediaId mediaRecommendationId:$mediaRecommendationId rating:$rating)", body: "{...RecommendationFragment}", fragments: [RecommendationFragment] });

export type SaveReviewSelect = { SaveReview: ReviewSelect };
export const SaveReviewDocument = /*#__PURE__*/ new AniListDocument<SaveReviewMutation, SaveReviewMutationVariables, Mutation>({ open: "mutation SaveReview($id:Int$mediaId:Int$body:String$summary:String$score:Int$private:Boolean){SaveReview(id:$id mediaId:$mediaId body:$body summary:$summary score:$score private:$private)", body: "{...ReviewFragment}", fragments: [ReviewFragment] });

export type SaveTextActivitySelect = { SaveTextActivity: TextActivitySelect };
export const SaveTextActivityDocument = /*#__PURE__*/ new AniListDocument<SaveTextActivityMutation, SaveTextActivityMutationVariables, Mutation>({ open: "mutation SaveTextActivity($id:Int$text:String$locked:Boolean){SaveTextActivity(id:$id text:$text locked:$locked)", body: "{id type userId createdAt text isLiked isLocked likeCount siteUrl}" });

export type SaveThreadSelect = { SaveThread: ThreadSelect };
export const SaveThreadDocument = /*#__PURE__*/ new AniListDocument<SaveThreadMutation, SaveThreadMutationVariables, Mutation>({ open: "mutation SaveThread($id:Int$title:String$body:String$categories:[Int]$mediaCategories:[Int]$sticky:Boolean$locked:Boolean){SaveThread(id:$id title:$title body:$body categories:$categories mediaCategories:$mediaCategories sticky:$sticky locked:$locked)", body: "{id title body userId createdAt updatedAt replyCount viewCount likeCount isLocked isSticky isSubscribed user{id name}}" });

export type SaveThreadCommentSelect = { SaveThreadComment: ThreadCommentSelect };
export const SaveThreadCommentDocument = /*#__PURE__*/ new AniListDocument<SaveThreadCommentMutation, SaveThreadCommentMutationVariables, Mutation>({ open: "mutation SaveThreadComment($id:Int$threadId:Int$parentCommentId:Int$comment:String$locked:Boolean){SaveThreadComment(id:$id threadId:$threadId parentCommentId:$parentCommentId comment:$comment locked:$locked)", body: "{id threadId userId comment createdAt updatedAt likeCount isLiked user{id name}}" });

export type SearchAnimeSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const SearchAnimeDocument = /*#__PURE__*/ new AniListDocument<SearchAnimeQuery, SearchAnimeQueryVariables, Query>({ open: "query SearchAnime($query:String$page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(search:$query type:ANIME)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type SearchMangaSelect = { Page: { pageInfo?: PageInfoSelect; media: MediaSelect } };
export const SearchMangaDocument = /*#__PURE__*/ new AniListDocument<SearchMangaQuery, SearchMangaQueryVariables, Query>({ open: "query SearchManga($query:String$page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "media(search:$query type:MANGA)", body: "{...MediaFragment}", fragments: [MediaFragment, MediaBasicFragment, MediaCoreFragment, TitleFragment, CoverImageFragment, DateFragment, MediaTagBasicFragment, MediaExternalLinkBasicFragment] });

export type SearchStudioSelect = { Page: { pageInfo?: PageInfoSelect; studios: StudioSelect } };
export const SearchStudioDocument = /*#__PURE__*/ new AniListDocument<SearchStudioQuery, SearchStudioQueryVariables, Query>({ open: "query SearchStudio($query:String$page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{total perPage currentPage lastPage hasNextPage}", list: "studios(search:$query)", body: "{...StudioNodeFragment}", fragments: [StudioNodeFragment] });

export type StaffBirthdayTodaySelect = { Page: { pageInfo?: PageInfoSelect; staff: StaffSelect } };
export const StaffBirthdayTodayDocument = /*#__PURE__*/ new AniListDocument<StaffBirthdayTodayQuery, StaffBirthdayTodayQueryVariables, Query>({ open: "query StaffBirthdayToday($page:Int$perPage:Int){Page(page:$page perPage:$perPage)", pageInfo: "{hasNextPage currentPage}", list: "staff(isBirthday:true)", body: "{id name{alternative first full last middle native userPreferred}}" });

export type ToggleActivityPinSelect = { ToggleActivityPin: ActivityUnionSelect };
export const ToggleActivityPinDocument = /*#__PURE__*/ new AniListDocument<ToggleActivityPinMutation, ToggleActivityPinMutationVariables, Mutation>({ open: "mutation ToggleActivityPin($id:Int$pinned:Boolean){ToggleActivityPin(id:$id pinned:$pinned)", body: "{__typename ...on TextActivity{id isPinned}...on ListActivity{id isPinned}...on MessageActivity{id isPinned}}" });

export type ToggleActivitySubscriptionSelect = { ToggleActivitySubscription: ActivityUnionSelect };
export const ToggleActivitySubscriptionDocument = /*#__PURE__*/ new AniListDocument<ToggleActivitySubscriptionMutation, ToggleActivitySubscriptionMutationVariables, Mutation>({ open: "mutation ToggleActivitySubscription($activityId:Int$subscribe:Boolean){ToggleActivitySubscription(activityId:$activityId subscribe:$subscribe)", body: "{__typename ...on TextActivity{id isSubscribed}...on ListActivity{id isSubscribed}...on MessageActivity{id isSubscribed}}" });

export type ToggleFavoriteAnimeSelect = { ToggleFavourite: FavouritesSelect };
export const ToggleFavoriteAnimeDocument = /*#__PURE__*/ new AniListDocument<ToggleFavoriteAnimeMutation, ToggleFavoriteAnimeMutationVariables, Mutation>({ open: "mutation ToggleFavoriteAnime($animeId:Int!){ToggleFavourite(animeId:$animeId)", body: "{anime(page:1 perPage:25){nodes{id}}}" });

export type ToggleFavoriteCharacterSelect = { ToggleFavourite: FavouritesSelect };
export const ToggleFavoriteCharacterDocument = /*#__PURE__*/ new AniListDocument<ToggleFavoriteCharacterMutation, ToggleFavoriteCharacterMutationVariables, Mutation>({ open: "mutation ToggleFavoriteCharacter($charID:Int!){ToggleFavourite(characterId:$charID)", body: "{characters(page:1 perPage:25){nodes{id}}}" });

export type ToggleFavoriteMangaSelect = { ToggleFavourite: FavouritesSelect };
export const ToggleFavoriteMangaDocument = /*#__PURE__*/ new AniListDocument<ToggleFavoriteMangaMutation, ToggleFavoriteMangaMutationVariables, Mutation>({ open: "mutation ToggleFavoriteManga($mangaId:Int!){ToggleFavourite(mangaId:$mangaId)", body: "{manga(page:1 perPage:25){nodes{id}}}" });

export type ToggleFavoriteStaffSelect = { ToggleFavourite: FavouritesSelect };
export const ToggleFavoriteStaffDocument = /*#__PURE__*/ new AniListDocument<ToggleFavoriteStaffMutation, ToggleFavoriteStaffMutationVariables, Mutation>({ open: "mutation ToggleFavoriteStaff($staffID:Int!){ToggleFavourite(staffId:$staffID)", body: "{staff(page:1 perPage:25){nodes{id}}}" });

export type ToggleFavoriteStudioSelect = { ToggleFavourite: FavouritesSelect };
export const ToggleFavoriteStudioDocument = /*#__PURE__*/ new AniListDocument<ToggleFavoriteStudioMutation, ToggleFavoriteStudioMutationVariables, Mutation>({ open: "mutation ToggleFavoriteStudio($studioId:Int!){ToggleFavourite(studioId:$studioId)", body: "{studios(page:1 perPage:25){nodes{id}}}" });

export type ToggleFollowSelect = { ToggleFollow: UserSelect };
export const ToggleFollowDocument = /*#__PURE__*/ new AniListDocument<ToggleFollowMutation, ToggleFollowMutationVariables, Mutation>({ open: "mutation ToggleFollow($userId:Int){ToggleFollow(userId:$userId)", body: "{id name isFollowing siteUrl}" });

export type ToggleLikeSelect = { ToggleLikeV2: LikeableUnionSelect };
export const ToggleLikeDocument = /*#__PURE__*/ new AniListDocument<ToggleLikeMutation, ToggleLikeMutationVariables, Mutation>({ open: "mutation ToggleLike($id:Int$type:LikeableType){ToggleLikeV2(id:$id type:$type)", body: "{__typename ...on ActivityReply{id}...on ListActivity{id}...on MessageActivity{id}...on TextActivity{id}...on Thread{id}...on ThreadComment{id}}" });

export type ToggleThreadSubscriptionSelect = { ToggleThreadSubscription: ThreadSelect };
export const ToggleThreadSubscriptionDocument = /*#__PURE__*/ new AniListDocument<ToggleThreadSubscriptionMutation, ToggleThreadSubscriptionMutationVariables, Mutation>({ open: "mutation ToggleThreadSubscription($threadId:Int$subscribe:Boolean){ToggleThreadSubscription(threadId:$threadId subscribe:$subscribe)", body: "{id isSubscribed}" });

export type UpdateMediaListEntriesSelect = { UpdateMediaListEntries: MediaListSelect };
export const UpdateMediaListEntriesDocument = /*#__PURE__*/ new AniListDocument<UpdateMediaListEntriesMutation, UpdateMediaListEntriesMutationVariables, Mutation>({ open: "mutation UpdateMediaListEntries($ids:[Int]$status:MediaListStatus$score:Float$scoreRaw:Int$progress:Int$progressVolumes:Int$repeat:Int$private:Boolean$notes:String$startedAt:FuzzyDateInput$completedAt:FuzzyDateInput$advancedScores:[Float]$hiddenFromStatusLists:Boolean$priority:Int){UpdateMediaListEntries(ids:$ids status:$status score:$score scoreRaw:$scoreRaw progress:$progress progressVolumes:$progressVolumes repeat:$repeat private:$private notes:$notes startedAt:$startedAt completedAt:$completedAt advancedScores:$advancedScores hiddenFromStatusLists:$hiddenFromStatusLists priority:$priority)", body: "{...MediaListFragment}", fragments: [MediaListFragment, DateFragment, MediaCoreFragment, TitleFragment, CoverImageFragment] });