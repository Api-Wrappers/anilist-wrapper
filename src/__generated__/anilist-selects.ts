import type { FieldArgs } from "../select/types";
import type { ActivityReplyTextArgs, CharacterDescriptionArgs, CharacterEdgeVoiceActorRolesArgs, CharacterEdgeVoiceActorsArgs, CharacterMediaArgs, FavouritesAnimeArgs, FavouritesCharactersArgs, FavouritesMangaArgs, FavouritesStaffArgs, FavouritesStudiosArgs, MediaAiringScheduleArgs, MediaCharactersArgs, MediaDescriptionArgs, MediaEdgeRelationTypeArgs, MediaEdgeVoiceActorRolesArgs, MediaEdgeVoiceActorsArgs, MediaListCollectionCustomListsArgs, MediaListCollectionStatusListsArgs, MediaListCustomListsArgs, MediaListScoreArgs, MediaRecommendationsArgs, MediaReviewsArgs, MediaSourceArgs, MediaStaffArgs, MediaStatusArgs, MediaStudiosArgs, MediaTitleEnglishArgs, MediaTitleNativeArgs, MediaTitleRomajiArgs, MediaTrendsArgs, MessageActivityMessageArgs, ReviewBodyArgs, SiteStatisticsAnimeArgs, SiteStatisticsCharactersArgs, SiteStatisticsMangaArgs, SiteStatisticsReviewsArgs, SiteStatisticsStaffArgs, SiteStatisticsStudiosArgs, SiteStatisticsUsersArgs, StaffCharacterMediaArgs, StaffCharactersArgs, StaffDescriptionArgs, StaffStaffMediaArgs, StudioMediaArgs, TextActivityTextArgs, ThreadBodyArgs, ThreadCommentCommentArgs, UserAboutArgs, UserFavouritesArgs, UserStatisticsCountriesArgs, UserStatisticsFormatsArgs, UserStatisticsGenresArgs, UserStatisticsLengthsArgs, UserStatisticsReleaseYearsArgs, UserStatisticsScoresArgs, UserStatisticsStaffArgs, UserStatisticsStartYearsArgs, UserStatisticsStatusesArgs, UserStatisticsStudiosArgs, UserStatisticsTagsArgs, UserStatisticsVoiceActorsArgs } from "./anilist-schema";
export interface ActivityLikeNotificationSelect {
  __typename?: true;
  activity?: ActivityUnionSelect;
  activityId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ActivityMentionNotificationSelect {
  __typename?: true;
  activity?: ActivityUnionSelect;
  activityId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ActivityMessageNotificationSelect {
  __typename?: true;
  activityId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  message?: MessageActivitySelect;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ActivityReplySelect {
  __typename?: true;
  activityId?: true;
  createdAt?: true;
  id?: true;
  isLiked?: true;
  likeCount?: true;
  likes?: UserSelect;
  text?: true | { $args: FieldArgs<ActivityReplyTextArgs> };
  user?: UserSelect;
  userId?: true;
}

export interface ActivityReplyLikeNotificationSelect {
  __typename?: true;
  activity?: ActivityUnionSelect;
  activityId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ActivityReplyNotificationSelect {
  __typename?: true;
  activity?: ActivityUnionSelect;
  activityId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ActivityReplySubscribedNotificationSelect {
  __typename?: true;
  activity?: ActivityUnionSelect;
  activityId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ActivityUnionSelect {
  __typename?: true;
  $on?: {
    ListActivity?: ListActivitySelect;
    MessageActivity?: MessageActivitySelect;
    TextActivity?: TextActivitySelect;
  };
}

export interface AiringNotificationSelect {
  __typename?: true;
  animeId?: true;
  contexts?: true;
  createdAt?: true;
  episode?: true;
  id?: true;
  media?: MediaSelect;
  type?: true;
}

export interface AiringProgressionSelect {
  __typename?: true;
  episode?: true;
  score?: true;
  watching?: true;
}

export interface AiringScheduleSelect {
  __typename?: true;
  airingAt?: true;
  episode?: true;
  id?: true;
  media?: MediaSelect;
  mediaId?: true;
  timeUntilAiring?: true;
}

export interface AiringScheduleConnectionSelect {
  __typename?: true;
  edges?: AiringScheduleEdgeSelect;
  nodes?: AiringScheduleSelect;
  pageInfo?: PageInfoSelect;
}

export interface AiringScheduleEdgeSelect {
  __typename?: true;
  id?: true;
  node?: AiringScheduleSelect;
}

export interface AniChartUserSelect {
  __typename?: true;
  highlights?: true;
  settings?: true;
  user?: UserSelect;
}

export interface CharacterSelect {
  __typename?: true;
  age?: true;
  bloodType?: true;
  dateOfBirth?: FuzzyDateSelect;
  description?: true | { $args: FieldArgs<CharacterDescriptionArgs> };
  favourites?: true;
  gender?: true;
  height?: HeightSelect;
  id?: true;
  image?: CharacterImageSelect;
  isFavourite?: true;
  isFavouriteBlocked?: true;
  media?: MediaConnectionSelect & { $args?: FieldArgs<CharacterMediaArgs> };
  modNotes?: true;
  name?: CharacterNameSelect;
  siteUrl?: true;
  updatedAt?: true;
}

export interface CharacterConnectionSelect {
  __typename?: true;
  edges?: CharacterEdgeSelect;
  nodes?: CharacterSelect;
  pageInfo?: PageInfoSelect;
}

export interface CharacterEdgeSelect {
  __typename?: true;
  favouriteOrder?: true;
  id?: true;
  media?: MediaSelect;
  name?: true;
  node?: CharacterSelect;
  role?: true;
  voiceActorRoles?: StaffRoleTypeSelect & { $args?: FieldArgs<CharacterEdgeVoiceActorRolesArgs> };
  voiceActors?: StaffSelect & { $args?: FieldArgs<CharacterEdgeVoiceActorsArgs> };
}

export interface CharacterImageSelect {
  __typename?: true;
  large?: true;
  medium?: true;
}

export interface CharacterNameSelect {
  __typename?: true;
  alternative?: true;
  alternativeSpoiler?: true;
  first?: true;
  full?: true;
  last?: true;
  middle?: true;
  native?: true;
  userPreferred?: true;
}

export interface CharacterSubmissionUpdateNotificationSelect {
  __typename?: true;
  character?: CharacterSelect;
  contexts?: true;
  createdAt?: true;
  id?: true;
  notes?: true;
  status?: true;
  type?: true;
}

export interface DeletedSelect {
  __typename?: true;
  deleted?: true;
}

export interface FavouritesSelect {
  __typename?: true;
  anime?: MediaConnectionSelect & { $args?: FieldArgs<FavouritesAnimeArgs> };
  characters?: CharacterConnectionSelect & { $args?: FieldArgs<FavouritesCharactersArgs> };
  manga?: MediaConnectionSelect & { $args?: FieldArgs<FavouritesMangaArgs> };
  staff?: StaffConnectionSelect & { $args?: FieldArgs<FavouritesStaffArgs> };
  studios?: StudioConnectionSelect & { $args?: FieldArgs<FavouritesStudiosArgs> };
}

export interface FollowingNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface FollowRequestAcceptedNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface FollowRequestNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  note?: true;
  pending?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface FormatStatsSelect {
  __typename?: true;
  amount?: true;
  format?: true;
}

export interface FuzzyDateSelect {
  __typename?: true;
  day?: true;
  month?: true;
  year?: true;
}

export interface GenreStatsSelect {
  __typename?: true;
  amount?: true;
  genre?: true;
  meanScore?: true;
  timeWatched?: true;
}

export interface HeightSelect {
  __typename?: true;
  initial?: HeightValueSelect;
  max?: HeightValueSelect;
  min?: HeightValueSelect;
}

export interface HeightValueSelect {
  __typename?: true;
  imperial?: true;
  metric?: true;
}

export interface LikeableUnionSelect {
  __typename?: true;
  $on?: {
    ActivityReply?: ActivityReplySelect;
    ListActivity?: ListActivitySelect;
    MessageActivity?: MessageActivitySelect;
    TextActivity?: TextActivitySelect;
    Thread?: ThreadSelect;
    ThreadComment?: ThreadCommentSelect;
  };
}

export interface ListActivitySelect {
  __typename?: true;
  createdAt?: true;
  id?: true;
  isLiked?: true;
  isLocked?: true;
  isPinned?: true;
  isSubscribed?: true;
  likeCount?: true;
  likes?: UserSelect;
  media?: MediaSelect;
  progress?: true;
  replies?: ActivityReplySelect;
  replyCount?: true;
  siteUrl?: true;
  status?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ListActivityOptionSelect {
  __typename?: true;
  disabled?: true;
  type?: true;
}

export interface ListScoreStatsSelect {
  __typename?: true;
  meanScore?: true;
  standardDeviation?: true;
}

export interface MediaSelect {
  __typename?: true;
  airingSchedule?: AiringScheduleConnectionSelect & { $args?: FieldArgs<MediaAiringScheduleArgs> };
  autoCreateForumThread?: true;
  averageScore?: true;
  bannerImage?: true;
  chapters?: true;
  characters?: CharacterConnectionSelect & { $args?: FieldArgs<MediaCharactersArgs> };
  countryOfOrigin?: true;
  coverImage?: MediaCoverImageSelect;
  description?: true | { $args: FieldArgs<MediaDescriptionArgs> };
  duration?: true;
  endDate?: FuzzyDateSelect;
  episodes?: true;
  externalLinks?: MediaExternalLinkSelect;
  favourites?: true;
  format?: true;
  genres?: true;
  hashtag?: true;
  id?: true;
  idMal?: true;
  isAdult?: true;
  isFavourite?: true;
  isFavouriteBlocked?: true;
  isLicensed?: true;
  isLocked?: true;
  isRecommendationBlocked?: true;
  isReviewBlocked?: true;
  meanScore?: true;
  mediaListEntry?: MediaListSelect;
  modNotes?: true;
  nextAiringEpisode?: AiringScheduleSelect;
  popularity?: true;
  previousAiringEpisode?: AiringScheduleSelect;
  rankings?: MediaRankSelect;
  recommendations?: RecommendationConnectionSelect & { $args?: FieldArgs<MediaRecommendationsArgs> };
  relations?: MediaConnectionSelect;
  reviews?: ReviewConnectionSelect & { $args?: FieldArgs<MediaReviewsArgs> };
  season?: true;
  seasonInt?: true;
  seasonYear?: true;
  siteUrl?: true;
  source?: true | { $args: FieldArgs<MediaSourceArgs> };
  staff?: StaffConnectionSelect & { $args?: FieldArgs<MediaStaffArgs> };
  startDate?: FuzzyDateSelect;
  stats?: MediaStatsSelect;
  status?: true | { $args: FieldArgs<MediaStatusArgs> };
  streamingEpisodes?: MediaStreamingEpisodeSelect;
  studios?: StudioConnectionSelect & { $args?: FieldArgs<MediaStudiosArgs> };
  synonyms?: true;
  tags?: MediaTagSelect;
  title?: MediaTitleSelect;
  trailer?: MediaTrailerSelect;
  trending?: true;
  trends?: MediaTrendConnectionSelect & { $args?: FieldArgs<MediaTrendsArgs> };
  type?: true;
  updatedAt?: true;
  volumes?: true;
  weightedScore?: true;
}

export interface MediaConnectionSelect {
  __typename?: true;
  edges?: MediaEdgeSelect;
  nodes?: MediaSelect;
  pageInfo?: PageInfoSelect;
}

export interface MediaCoverImageSelect {
  __typename?: true;
  color?: true;
  extraLarge?: true;
  large?: true;
  medium?: true;
}

export interface MediaDataChangeNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  media?: MediaSelect;
  mediaId?: true;
  reason?: true;
  type?: true;
}

export interface MediaDeletionNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  deletedMediaTitle?: true;
  id?: true;
  reason?: true;
  type?: true;
}

export interface MediaEdgeSelect {
  __typename?: true;
  characterName?: true;
  characterRole?: true;
  characters?: CharacterSelect;
  dubGroup?: true;
  favouriteOrder?: true;
  id?: true;
  isMainStudio?: true;
  node?: MediaSelect;
  relationType?: true | { $args: FieldArgs<MediaEdgeRelationTypeArgs> };
  roleNotes?: true;
  staffRole?: true;
  voiceActorRoles?: StaffRoleTypeSelect & { $args?: FieldArgs<MediaEdgeVoiceActorRolesArgs> };
  voiceActors?: StaffSelect & { $args?: FieldArgs<MediaEdgeVoiceActorsArgs> };
}

export interface MediaExternalLinkSelect {
  __typename?: true;
  color?: true;
  icon?: true;
  id?: true;
  isDisabled?: true;
  language?: true;
  notes?: true;
  site?: true;
  siteId?: true;
  type?: true;
  url?: true;
}

export interface MediaListSelect {
  __typename?: true;
  advancedScores?: true;
  completedAt?: FuzzyDateSelect;
  createdAt?: true;
  customLists?: true | { $args: FieldArgs<MediaListCustomListsArgs> };
  hiddenFromStatusLists?: true;
  id?: true;
  media?: MediaSelect;
  mediaId?: true;
  notes?: true;
  priority?: true;
  private?: true;
  progress?: true;
  progressVolumes?: true;
  repeat?: true;
  score?: true | { $args: FieldArgs<MediaListScoreArgs> };
  startedAt?: FuzzyDateSelect;
  status?: true;
  updatedAt?: true;
  user?: UserSelect;
  userId?: true;
}

export interface MediaListCollectionSelect {
  __typename?: true;
  customLists?: MediaListSelect & { $args?: FieldArgs<MediaListCollectionCustomListsArgs> };
  hasNextChunk?: true;
  lists?: MediaListGroupSelect;
  statusLists?: MediaListSelect & { $args?: FieldArgs<MediaListCollectionStatusListsArgs> };
  user?: UserSelect;
}

export interface MediaListGroupSelect {
  __typename?: true;
  entries?: MediaListSelect;
  isCustomList?: true;
  isSplitCompletedList?: true;
  name?: true;
  status?: true;
}

export interface MediaListOptionsSelect {
  __typename?: true;
  animeList?: MediaListTypeOptionsSelect;
  mangaList?: MediaListTypeOptionsSelect;
  rowOrder?: true;
  scoreFormat?: true;
  sharedTheme?: true;
  sharedThemeEnabled?: true;
  useLegacyLists?: true;
}

export interface MediaListTypeOptionsSelect {
  __typename?: true;
  advancedScoring?: true;
  advancedScoringEnabled?: true;
  customLists?: true;
  sectionOrder?: true;
  splitCompletedSectionByFormat?: true;
  theme?: true;
}

export interface MediaMergeNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  deletedMediaTitles?: true;
  id?: true;
  media?: MediaSelect;
  mediaId?: true;
  reason?: true;
  type?: true;
}

export interface MediaRankSelect {
  __typename?: true;
  allTime?: true;
  context?: true;
  format?: true;
  id?: true;
  rank?: true;
  season?: true;
  type?: true;
  year?: true;
}

export interface MediaStatsSelect {
  __typename?: true;
  airingProgression?: AiringProgressionSelect;
  scoreDistribution?: ScoreDistributionSelect;
  statusDistribution?: StatusDistributionSelect;
}

export interface MediaStreamingEpisodeSelect {
  __typename?: true;
  site?: true;
  thumbnail?: true;
  title?: true;
  url?: true;
}

export interface MediaSubmissionUpdateNotificationSelect {
  __typename?: true;
  contexts?: true;
  createdAt?: true;
  id?: true;
  media?: MediaSelect;
  notes?: true;
  status?: true;
  submittedTitle?: true;
  type?: true;
}

export interface MediaTagSelect {
  __typename?: true;
  category?: true;
  description?: true;
  id?: true;
  isAdult?: true;
  isGeneralSpoiler?: true;
  isMediaSpoiler?: true;
  name?: true;
  rank?: true;
  userId?: true;
}

export interface MediaTitleSelect {
  __typename?: true;
  english?: true | { $args: FieldArgs<MediaTitleEnglishArgs> };
  native?: true | { $args: FieldArgs<MediaTitleNativeArgs> };
  romaji?: true | { $args: FieldArgs<MediaTitleRomajiArgs> };
  userPreferred?: true;
}

export interface MediaTrailerSelect {
  __typename?: true;
  id?: true;
  site?: true;
  thumbnail?: true;
}

export interface MediaTrendSelect {
  __typename?: true;
  averageScore?: true;
  date?: true;
  episode?: true;
  inProgress?: true;
  media?: MediaSelect;
  mediaId?: true;
  popularity?: true;
  releasing?: true;
  trending?: true;
  weightedScore?: true;
}

export interface MediaTrendConnectionSelect {
  __typename?: true;
  edges?: MediaTrendEdgeSelect;
  nodes?: MediaTrendSelect;
  pageInfo?: PageInfoSelect;
}

export interface MediaTrendEdgeSelect {
  __typename?: true;
  node?: MediaTrendSelect;
}

export interface MessageActivitySelect {
  __typename?: true;
  createdAt?: true;
  id?: true;
  isLiked?: true;
  isLocked?: true;
  isPinned?: true;
  isPrivate?: true;
  isSubscribed?: true;
  likeCount?: true;
  likes?: UserSelect;
  message?: true | { $args: FieldArgs<MessageActivityMessageArgs> };
  messenger?: UserSelect;
  messengerId?: true;
  recipient?: UserSelect;
  recipientId?: true;
  replies?: ActivityReplySelect;
  replyCount?: true;
  siteUrl?: true;
  type?: true;
}

export interface NotificationOptionSelect {
  __typename?: true;
  enabled?: true;
  type?: true;
}

export interface NotificationUnionSelect {
  __typename?: true;
  $on?: {
    ActivityLikeNotification?: ActivityLikeNotificationSelect;
    ActivityMentionNotification?: ActivityMentionNotificationSelect;
    ActivityMessageNotification?: ActivityMessageNotificationSelect;
    ActivityReplyLikeNotification?: ActivityReplyLikeNotificationSelect;
    ActivityReplyNotification?: ActivityReplyNotificationSelect;
    ActivityReplySubscribedNotification?: ActivityReplySubscribedNotificationSelect;
    AiringNotification?: AiringNotificationSelect;
    CharacterSubmissionUpdateNotification?: CharacterSubmissionUpdateNotificationSelect;
    FollowRequestAcceptedNotification?: FollowRequestAcceptedNotificationSelect;
    FollowRequestNotification?: FollowRequestNotificationSelect;
    FollowingNotification?: FollowingNotificationSelect;
    MediaDataChangeNotification?: MediaDataChangeNotificationSelect;
    MediaDeletionNotification?: MediaDeletionNotificationSelect;
    MediaMergeNotification?: MediaMergeNotificationSelect;
    MediaSubmissionUpdateNotification?: MediaSubmissionUpdateNotificationSelect;
    RelatedMediaAdditionNotification?: RelatedMediaAdditionNotificationSelect;
    StaffSubmissionUpdateNotification?: StaffSubmissionUpdateNotificationSelect;
    ThreadCommentLikeNotification?: ThreadCommentLikeNotificationSelect;
    ThreadCommentMentionNotification?: ThreadCommentMentionNotificationSelect;
    ThreadCommentReplyNotification?: ThreadCommentReplyNotificationSelect;
    ThreadCommentSubscribedNotification?: ThreadCommentSubscribedNotificationSelect;
    ThreadLikeNotification?: ThreadLikeNotificationSelect;
  };
}

export interface PageInfoSelect {
  __typename?: true;
  currentPage?: true;
  hasNextPage?: true;
  lastPage?: true;
  perPage?: true;
  total?: true;
}

export interface ParsedMarkdownSelect {
  __typename?: true;
  html?: true;
}

export interface RecommendationSelect {
  __typename?: true;
  id?: true;
  media?: MediaSelect;
  mediaRecommendation?: MediaSelect;
  rating?: true;
  user?: UserSelect;
  userRating?: true;
}

export interface RecommendationConnectionSelect {
  __typename?: true;
  edges?: RecommendationEdgeSelect;
  nodes?: RecommendationSelect;
  pageInfo?: PageInfoSelect;
}

export interface RecommendationEdgeSelect {
  __typename?: true;
  node?: RecommendationSelect;
}

export interface RelatedMediaAdditionNotificationSelect {
  __typename?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  media?: MediaSelect;
  mediaId?: true;
  type?: true;
}

export interface ReviewSelect {
  __typename?: true;
  body?: true | { $args: FieldArgs<ReviewBodyArgs> };
  createdAt?: true;
  id?: true;
  media?: MediaSelect;
  mediaId?: true;
  mediaType?: true;
  private?: true;
  rating?: true;
  ratingAmount?: true;
  score?: true;
  siteUrl?: true;
  summary?: true;
  updatedAt?: true;
  user?: UserSelect;
  userId?: true;
  userRating?: true;
}

export interface ReviewConnectionSelect {
  __typename?: true;
  edges?: ReviewEdgeSelect;
  nodes?: ReviewSelect;
  pageInfo?: PageInfoSelect;
}

export interface ReviewEdgeSelect {
  __typename?: true;
  node?: ReviewSelect;
}

export interface ScoreDistributionSelect {
  __typename?: true;
  amount?: true;
  score?: true;
}

export interface SiteStatisticsSelect {
  __typename?: true;
  anime?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsAnimeArgs> };
  characters?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsCharactersArgs> };
  manga?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsMangaArgs> };
  reviews?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsReviewsArgs> };
  staff?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsStaffArgs> };
  studios?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsStudiosArgs> };
  users?: SiteTrendConnectionSelect & { $args?: FieldArgs<SiteStatisticsUsersArgs> };
}

export interface SiteTrendSelect {
  __typename?: true;
  change?: true;
  count?: true;
  date?: true;
}

export interface SiteTrendConnectionSelect {
  __typename?: true;
  edges?: SiteTrendEdgeSelect;
  nodes?: SiteTrendSelect;
  pageInfo?: PageInfoSelect;
}

export interface SiteTrendEdgeSelect {
  __typename?: true;
  node?: SiteTrendSelect;
}

export interface StaffSelect {
  __typename?: true;
  age?: true;
  bloodType?: true;
  characterMedia?: MediaConnectionSelect & { $args?: FieldArgs<StaffCharacterMediaArgs> };
  characters?: CharacterConnectionSelect & { $args?: FieldArgs<StaffCharactersArgs> };
  dateOfBirth?: FuzzyDateSelect;
  dateOfDeath?: FuzzyDateSelect;
  description?: true | { $args: FieldArgs<StaffDescriptionArgs> };
  favourites?: true;
  gender?: true;
  height?: HeightSelect;
  homeTown?: true;
  id?: true;
  image?: StaffImageSelect;
  isFavourite?: true;
  isFavouriteBlocked?: true;
  language?: true;
  languageV2?: true;
  modNotes?: true;
  name?: StaffNameSelect;
  primaryOccupations?: true;
  siteUrl?: true;
  staff?: StaffSelect;
  staffMedia?: MediaConnectionSelect & { $args?: FieldArgs<StaffStaffMediaArgs> };
  submissionNotes?: true;
  submissionStatus?: true;
  submitter?: UserSelect;
  updatedAt?: true;
  yearsActive?: true;
}

export interface StaffConnectionSelect {
  __typename?: true;
  edges?: StaffEdgeSelect;
  nodes?: StaffSelect;
  pageInfo?: PageInfoSelect;
}

export interface StaffEdgeSelect {
  __typename?: true;
  favouriteOrder?: true;
  id?: true;
  node?: StaffSelect;
  role?: true;
}

export interface StaffImageSelect {
  __typename?: true;
  large?: true;
  medium?: true;
}

export interface StaffNameSelect {
  __typename?: true;
  alternative?: true;
  first?: true;
  full?: true;
  last?: true;
  middle?: true;
  native?: true;
  userPreferred?: true;
}

export interface StaffRoleTypeSelect {
  __typename?: true;
  characterName?: true;
  dubGroup?: true;
  roleNotes?: true;
  voiceActor?: StaffSelect;
}

export interface StaffStatsSelect {
  __typename?: true;
  amount?: true;
  meanScore?: true;
  staff?: StaffSelect;
  timeWatched?: true;
}

export interface StaffSubmissionUpdateNotificationSelect {
  __typename?: true;
  contexts?: true;
  createdAt?: true;
  id?: true;
  notes?: true;
  staff?: StaffSelect;
  status?: true;
  type?: true;
}

export interface StatusDistributionSelect {
  __typename?: true;
  amount?: true;
  status?: true;
}

export interface StudioSelect {
  __typename?: true;
  favourites?: true;
  id?: true;
  isAnimationStudio?: true;
  isFavourite?: true;
  media?: MediaConnectionSelect & { $args?: FieldArgs<StudioMediaArgs> };
  name?: true;
  siteUrl?: true;
}

export interface StudioConnectionSelect {
  __typename?: true;
  edges?: StudioEdgeSelect;
  nodes?: StudioSelect;
  pageInfo?: PageInfoSelect;
}

export interface StudioEdgeSelect {
  __typename?: true;
  favouriteOrder?: true;
  id?: true;
  isMain?: true;
  node?: StudioSelect;
}

export interface StudioStatsSelect {
  __typename?: true;
  amount?: true;
  meanScore?: true;
  studio?: StudioSelect;
  timeWatched?: true;
}

export interface TagStatsSelect {
  __typename?: true;
  amount?: true;
  meanScore?: true;
  tag?: MediaTagSelect;
  timeWatched?: true;
}

export interface TextActivitySelect {
  __typename?: true;
  createdAt?: true;
  id?: true;
  isLiked?: true;
  isLocked?: true;
  isPinned?: true;
  isSubscribed?: true;
  likeCount?: true;
  likes?: UserSelect;
  replies?: ActivityReplySelect;
  replyCount?: true;
  siteUrl?: true;
  text?: true | { $args: FieldArgs<TextActivityTextArgs> };
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ThreadSelect {
  __typename?: true;
  body?: true | { $args: FieldArgs<ThreadBodyArgs> };
  categories?: ThreadCategorySelect;
  createdAt?: true;
  id?: true;
  isLiked?: true;
  isLocked?: true;
  isSticky?: true;
  isSubscribed?: true;
  likeCount?: true;
  likes?: UserSelect;
  mediaCategories?: MediaSelect;
  repliedAt?: true;
  replyCommentId?: true;
  replyCount?: true;
  replyUser?: UserSelect;
  replyUserId?: true;
  siteUrl?: true;
  title?: true;
  updatedAt?: true;
  user?: UserSelect;
  userId?: true;
  viewCount?: true;
}

export interface ThreadCategorySelect {
  __typename?: true;
  id?: true;
  name?: true;
}

export interface ThreadCommentSelect {
  __typename?: true;
  childComments?: true;
  comment?: true | { $args: FieldArgs<ThreadCommentCommentArgs> };
  createdAt?: true;
  id?: true;
  isLiked?: true;
  isLocked?: true;
  likeCount?: true;
  likes?: UserSelect;
  siteUrl?: true;
  thread?: ThreadSelect;
  threadId?: true;
  updatedAt?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ThreadCommentLikeNotificationSelect {
  __typename?: true;
  comment?: ThreadCommentSelect;
  commentId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  thread?: ThreadSelect;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ThreadCommentMentionNotificationSelect {
  __typename?: true;
  comment?: ThreadCommentSelect;
  commentId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  thread?: ThreadSelect;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ThreadCommentReplyNotificationSelect {
  __typename?: true;
  comment?: ThreadCommentSelect;
  commentId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  thread?: ThreadSelect;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ThreadCommentSubscribedNotificationSelect {
  __typename?: true;
  comment?: ThreadCommentSelect;
  commentId?: true;
  context?: true;
  createdAt?: true;
  id?: true;
  thread?: ThreadSelect;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface ThreadLikeNotificationSelect {
  __typename?: true;
  comment?: ThreadCommentSelect;
  context?: true;
  createdAt?: true;
  id?: true;
  thread?: ThreadSelect;
  threadId?: true;
  type?: true;
  user?: UserSelect;
  userId?: true;
}

export interface UserSelect {
  __typename?: true;
  about?: true | { $args: FieldArgs<UserAboutArgs> };
  avatar?: UserAvatarSelect;
  bannerImage?: true;
  bans?: true;
  createdAt?: true;
  donatorBadge?: true;
  donatorTier?: true;
  favourites?: FavouritesSelect & { $args?: FieldArgs<UserFavouritesArgs> };
  followRequestNote?: true;
  id?: true;
  isBlocked?: true;
  isFollowRequested?: true;
  isFollower?: true;
  isFollowing?: true;
  isLocked?: true;
  mediaListOptions?: MediaListOptionsSelect;
  moderatorRoles?: true;
  moderatorStatus?: true;
  name?: true;
  options?: UserOptionsSelect;
  previousNames?: UserPreviousNameSelect;
  privacy?: true;
  siteUrl?: true;
  statistics?: UserStatisticTypesSelect;
  stats?: UserStatsSelect;
  unreadNotificationCount?: true;
  updatedAt?: true;
}

export interface UserActivityHistorySelect {
  __typename?: true;
  amount?: true;
  date?: true;
  level?: true;
}

export interface UserAvatarSelect {
  __typename?: true;
  large?: true;
  medium?: true;
}

export interface UserCountryStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  country?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
}

export interface UserFormatStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  format?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
}

export interface UserGenreStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  genre?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
}

export interface UserLengthStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  length?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
}

export interface UserOptionsSelect {
  __typename?: true;
  activityMergeTime?: true;
  airingNotifications?: true;
  disabledListActivity?: ListActivityOptionSelect;
  displayAdultActivities?: true;
  displayAdultContent?: true;
  includeAdultContentInQuickSearch?: true;
  includeAdultContentInSearch?: true;
  notificationOptions?: NotificationOptionSelect;
  profileColor?: true;
  restrictMessagesToFollowing?: true;
  staffNameLanguage?: true;
  timezone?: true;
  timezoneName?: true;
  titleLanguage?: true;
}

export interface UserPreviousNameSelect {
  __typename?: true;
  createdAt?: true;
  name?: true;
  updatedAt?: true;
}

export interface UserReleaseYearStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  releaseYear?: true;
}

export interface UserScoreStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  score?: true;
}

export interface UserStaffStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  staff?: StaffSelect;
}

export interface UserStartYearStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  startYear?: true;
}

export interface UserStatisticsSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  countries?: UserCountryStatisticSelect & { $args?: FieldArgs<UserStatisticsCountriesArgs> };
  episodesWatched?: true;
  formats?: UserFormatStatisticSelect & { $args?: FieldArgs<UserStatisticsFormatsArgs> };
  genres?: UserGenreStatisticSelect & { $args?: FieldArgs<UserStatisticsGenresArgs> };
  lengths?: UserLengthStatisticSelect & { $args?: FieldArgs<UserStatisticsLengthsArgs> };
  meanScore?: true;
  minutesWatched?: true;
  releaseYears?: UserReleaseYearStatisticSelect & { $args?: FieldArgs<UserStatisticsReleaseYearsArgs> };
  scores?: UserScoreStatisticSelect & { $args?: FieldArgs<UserStatisticsScoresArgs> };
  staff?: UserStaffStatisticSelect & { $args?: FieldArgs<UserStatisticsStaffArgs> };
  standardDeviation?: true;
  startYears?: UserStartYearStatisticSelect & { $args?: FieldArgs<UserStatisticsStartYearsArgs> };
  statuses?: UserStatusStatisticSelect & { $args?: FieldArgs<UserStatisticsStatusesArgs> };
  studios?: UserStudioStatisticSelect & { $args?: FieldArgs<UserStatisticsStudiosArgs> };
  tags?: UserTagStatisticSelect & { $args?: FieldArgs<UserStatisticsTagsArgs> };
  voiceActors?: UserVoiceActorStatisticSelect & { $args?: FieldArgs<UserStatisticsVoiceActorsArgs> };
  volumesRead?: true;
}

export interface UserStatisticTypesSelect {
  __typename?: true;
  anime?: UserStatisticsSelect;
  manga?: UserStatisticsSelect;
}

export interface UserStatsSelect {
  __typename?: true;
  activityHistory?: UserActivityHistorySelect;
  animeListScores?: ListScoreStatsSelect;
  animeScoreDistribution?: ScoreDistributionSelect;
  animeStatusDistribution?: StatusDistributionSelect;
  chaptersRead?: true;
  favouredActors?: StaffStatsSelect;
  favouredFormats?: FormatStatsSelect;
  favouredGenres?: GenreStatsSelect;
  favouredGenresOverview?: GenreStatsSelect;
  favouredStaff?: StaffStatsSelect;
  favouredStudios?: StudioStatsSelect;
  favouredTags?: TagStatsSelect;
  favouredYears?: YearStatsSelect;
  mangaListScores?: ListScoreStatsSelect;
  mangaScoreDistribution?: ScoreDistributionSelect;
  mangaStatusDistribution?: StatusDistributionSelect;
  watchedTime?: true;
}

export interface UserStatusStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  status?: true;
}

export interface UserStudioStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  studio?: StudioSelect;
}

export interface UserTagStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  tag?: MediaTagSelect;
}

export interface UserVoiceActorStatisticSelect {
  __typename?: true;
  chaptersRead?: true;
  characterIds?: true;
  count?: true;
  meanScore?: true;
  mediaIds?: true;
  minutesWatched?: true;
  voiceActor?: StaffSelect;
}

export interface YearStatsSelect {
  __typename?: true;
  amount?: true;
  meanScore?: true;
  year?: true;
}