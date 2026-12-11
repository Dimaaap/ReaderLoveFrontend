const BASE_BACKEND_URL = "http://localhost:8030/api/v1"

const SocialLinks = {
    ALL_SOCIAL_LINKS: `${BASE_BACKEND_URL}/social_links/`
}

const Reviews = {
    ALL_REVIEWS: `${BASE_BACKEND_URL}/reviews/`
}

const Books = {
    BOOK_BY_ID: (bookId) => `${BASE_BACKEND_URL}/books/${ bookId }`,
    BOOK_BY_SLUG: (slug) => `${BASE_BACKEND_URL}/books/by-slug/${slug}`,
    BOOK_BY_SLUG_FOR_USER_WITH_STATUS: (username, bookSlug) => `${BASE_BACKEND_URL}/books/by-slug/${bookSlug}/${username}`,
    UPDATE_USER_BOOK_READING_STATUS: (username, bookSlug) => `${BASE_BACKEND_URL}/books/${username}/status/${bookSlug}`,
    USER_ACTIVE_BOOKS: (username) => `${BASE_BACKEND_URL}/books/${username}/books`,
    BOOK_WITH_READ_SESSIONS: (username, bookSlug) => `${BASE_BACKEND_URL}/books/${username}/slug/${bookSlug}`,
    DELETE_BOOK_STATUS: (username, bookSlug) => `${BASE_BACKEND_URL}/books/status/${bookSlug}/${username}`,
    USER_LAST_READING_BOOK: (username, limit=5) => `${BASE_BACKEND_URL}/books/current-reading/${username}?limit=${limit}`,
    EXPORT_USER_BOOKS: (username) => `${BASE_BACKEND_URL}/books/${username}/export`,
    CREATE_BOOK: `${BASE_BACKEND_URL}/books/`,
    UPLOAD_COVER: `${BASE_BACKEND_URL}/books/upload-cover`,
    ALL_BOOKS: (limit, searchQuery) => `${BASE_BACKEND_URL}/books/?search=${searchQuery}&limit=${limit}`,
    GET_SIMILAR_BOOKS: (bookSlug, limit=6) => `${BASE_BACKEND_URL}/books/${bookSlug}/similar?limit=${limit}`,
    UPLOAD_BOOK_COVER: (username, bookSlug) => `${BASE_BACKEND_URL}/books/${username}/cover/${bookSlug}`
}

const BookGenres = {
    BOOK_GENRE_BY_SLUG: (slug) => `${BASE_BACKEND_URL}/book_genres/by-slug/${slug}`,
    ALL_BOOK_GENRES: (limit=10, offset=0) => `${BASE_BACKEND_URL}/book_genres/?limit=${limit}&offset=${offset}`
}

const Users = {
    REGISTER: `${BASE_BACKEND_URL}/users/auth/register`,
    VERIFY: `${BASE_BACKEND_URL}/users/auth/verify`,
    ME: `${BASE_BACKEND_URL}/users/auth/me`,
    LOGIN: `${BASE_BACKEND_URL}/users/auth/login`,
    LOGIN_WITH_GOOGLE: "http://localhost:8030/api/v1/users/auth/google/callback",
    LOGTIN_WITH_GITHUB: "http://localhost:8030/api/v1/users/auth/github/callback",
    FORGOT_PASSWORD: `${BASE_BACKEND_URL}/users/auth/forgot-password`,
    RESET_PASSWORD: `${BASE_BACKEND_URL}/users/auth/reset-password`,
    UPLOAD_AVATAR: `${BASE_BACKEND_URL}/users/auth/me/avatar`,
    CHANGE_PASSWORD: `${BASE_BACKEND_URL}/users/auth/me/change-password`,
    GET_USER_SETTINGS: `${BASE_BACKEND_URL}/users/auth/me/settings`,
    UPDATE_USER_SETTINGS: `${BASE_BACKEND_URL}/users/auth/me/settings`,
    GET_USER_BY_USERNAME: (username) => `${BASE_BACKEND_URL}/users/auth/user/${username}`,
    SEARCH_USERS: (search, limit=20) => `${ BASE_BACKEND_URL }/users/auth/users/search?q=${encodeURIComponent(search)}&limit=${limit}`,
    TOGGLE_FOLLOW_USER: (userId) => `${ BASE_BACKEND_URL }/users/auth/users/${ userId }/follow`,
    GET_USER_FOLLOWING: (username, limit, offset) => `${ BASE_BACKEND_URL }/users/auth/users/${username}/following?limit=${limit}&offset=${offset}`,
    GET_USER_FOLLOWING_WITH_READING_SESSIONS: (daysCount=30, limit, offset) => `${ BASE_BACKEND_URL }/users/auth/users/following/reading-sessions?days=${daysCount}&limit=${limit}&offset=${offset}`

}

const TemporaryQuotes = {
    TODAY_QUOTE: `${BASE_BACKEND_URL}/template_quotes/today`
}

const ReadingSessions = {
    USER_LAST_READING_SESSIONS: (username, limit) => `${BASE_BACKEND_URL}/reading-sessions/by-username?username=${username}&limit=${limit}`,
    CREATE_READING_SESSION: `${BASE_BACKEND_URL}/reading-sessions/`,
    PATCH_READING_SESSION: (sessionId) => `${BASE_BACKEND_URL}/reading-sessions/${sessionId}`,
    DELETE_READING_SESSION: (sessionId) => `${BASE_BACKEND_URL}/reading-sessions/${sessionId}`,
    USER_READING_SESSIONS_FOR_YEAR_AND_MONTH: (username, year, month) => `${BASE_BACKEND_URL}/reading-sessions/calendar/${username}?year=${year}&month=${month}`,
    ACTIVE_SESSIONS: (username) => `${BASE_BACKEND_URL}/reading-sessions/active?current_username=${username}`,
    TOGGLE_REACTION: (sessionId, username) => `${BASE_BACKEND_URL}/session_reactions/session_reactions/${sessionId}?username=${username}`,
    PAUSE_SESSION: (sessionId) => `${BASE_BACKEND_URL}/reading-sessions/${ sessionId }/pause`,
    RESUME_SESSION: (sessionId) => `${BASE_BACKEND_URL}/reading-sessions/${ sessionId }/resume`
}

const BookNotes = {
    USER_ALL_NOTES_FOR_BOOK: (username, bookId) => `${BASE_BACKEND_URL}/book-notes/by-user-book?username=${username}&book_id=${bookId}`,
    USER_LAST_BOOK_NOTES: (username, limit) => `${BASE_BACKEND_URL}/book-notes/by-username?username=${username}&limit=${limit}`,
    TOGGLE_NOTE_IMPORTANCE: (noteId) => `${BASE_BACKEND_URL}/book-notes/${noteId}/toggle-importance`,
    CREATE_BOOK_NOTE: `${BASE_BACKEND_URL}/book-notes/`,
    PARTIAL_UPDATE_NOTE: (noteId) => `${BASE_BACKEND_URL}/book-notes/${noteId}`,
    DELETE_NOTE: (noteId) => `${BASE_BACKEND_URL}/book-notes/${noteId}`,
    EXPORT_BOOK_NOTES: (username) => `${BASE_BACKEND_URL}/book-notes/${username}/export-notes`
}

const UserGoals = {
    USER_ALL_GOALS: (username) => `${BASE_BACKEND_URL}/user-goals/by-username?username=${username}`
}

const WebSockets = {
    userOnline: (userId) => `ws://localhost:8030/ws/presence/${userId}`
}

const BookReviews = {
    bookReview: `${BASE_BACKEND_URL}/book-reviews/`,
    bookReviewsByBookId: (bookId, limit, offset) => `${BASE_BACKEND_URL}/book-reviews/by-book-id?book_id=${bookId}&limit=${limit}&offset=${offset}`,
    setBookRating: (bookId, username) => `${BASE_BACKEND_URL}/book-reviews/by-book-id/${bookId}/rating/${username}`
}

const BookPublishers = {
    ALL_BOOK_PUBLISHERS: (limit=10, offset=0) => `${BASE_BACKEND_URL}/book_publishers/?limit=${limit}&offset=${offset}`
}

const BookAuthors = {
    ALL_AUTHORS: (limit=10, offset=0) => `${BASE_BACKEND_URL}/book_authors/?limit=${limit}&offset=${offset}`
}

const Challenges = {
    ALL_CHALLENGES: `${BASE_BACKEND_URL}/challenges/challenges/`,
    CHALLENGES_SUMMARIES: `${BASE_BACKEND_URL}/challenges/challenges/summaries`,
    JOIN_CHALLENGE: (challengeId, username) => `${BASE_BACKEND_URL}/challenges/challenges/${challengeId}/join/${username}`,
    LEAVE_CHALLENGE: (challengeId, username) => `${BASE_BACKEND_URL}/challenges/challenges/${challengeId}/leave/${username}`
}

const BookSelections = {
    ALL_BOOK_SELECTIONS: (isActive=true) => `${BASE_BACKEND_URL}/books_selections/?is_active=${isActive}`,
    BOOK_SELECTION_BY_IDENTIFIER: (identifier, username) => `${BASE_BACKEND_URL}/books_selections/${ identifier }?username=${ username }`
}

const Statistics = {
    USER_STATS: (username, period="3m") => `${ BASE_BACKEND_URL }/statistics/${ username }/?period=${ period }`
}

const Changelog = {
    GET_CHANGELOG: `${BASE_BACKEND_URL}/changelog/`
}

const BookCollections = {
    GET_USER_COLLECTIONS: (username) => `${BASE_BACKEND_URL}/book-collections/${ username }`,
    GET_USER_COLLECTIONS_DETAILS: (collectionId, username) => `${BASE_BACKEND_URL}/book-collections/detail/${collectionId}?username=${username}`,
    DELETE_USER_COLLECTION: (collectionId, username) => `${BASE_BACKEND_URL}/book-collections/${collectionId}/${username}`,
    ADD_BOOK_TO_USER_COLLECTION: (collectionId, bookId, username) => `${BASE_BACKEND_URL}/book-collections/${collectionId}/books/${bookId}/${username}`,
    REMOVE_BOOK_FROM_USER_COLLECTION: (collectionId, bookId, username) => `${BASE_BACKEND_URL}/book-collections/${collectionId}/books/${bookId}/${username}`
}

const ReadingCycles = {
    CREATE_READING_CYCLE: (username, bookId) => `${BASE_BACKEND_URL}/reading_cycles/${username}/books/${bookId}`,
    DELETE_READING_CYCLE: (username, cycleId) => `${BASE_BACKEND_URL}/reading_cycles/${username}/${cycleId}`,
    REREAD_BOOK: (username, cycleId) => `${BASE_BACKEND_URL}/reading_cycles/${username}/books/${cycleId}/reread`
}

const Geography = {
    GET_GEOGRAPHY_STATS: (username, bookStatus="all") => `${BASE_BACKEND_URL}/countries/geography/${username}?book_status=${bookStatus}`
}

const ReadingStreak = {
    MY_STREAK: (withRelations = true) => `${BASE_BACKEND_URL}/reading_streaks/?with_realtions=${withRelations}`,
    CREATE_STREAK: `${BASE_BACKEND_URL}/reading_streaks/`,
    UPDATE_GOAL: `${BASE_BACKEND_URL}/reading_streaks/goal`,
    ADD_FREEZES: (amount = 1) => `${BASE_BACKEND_URL}/reading_streaks/freezes/add?amount=${amount}`,
    RESET_STREAK: `${BASE_BACKEND_URL}/reading_streaks/reset`,
    FREEZE_DAYS: (startDate, endDate) => {
        const params = new URLSearchParams();
        if (startDate) {
            params.set("start_date", startDate);
        } 
        if (endDate) {
            params.set("end_date", endDate);
        }
        const query = params.toString();
        return `${BASE_BACKEND_URL}/reading_streaks/freezes/${query ? `?${query}` : ""}`
    },
    CREATE_FREEZE_DAY: (frozenDate, source="manual") => 
        `${BASE_BACKEND_URL}/reading_streak_freeze/?frozen_date=${encodeURIComponent(frozenDate)}&source=${encodeURIComponent(source)}`,
    RECOVER_READING_STREAKS: `${BASE_BACKEND_URL}/reading_streaks/reset`,
    RESOLVE_MISSED: `${BASE_BACKEND_URL}/reading_streaks/resolve-missed`
}

const BookSeries = {
    GET_USER_SERIES_SHELVES: (username, onlyStarted, search=null, limit, offset) => 
        `${BASE_BACKEND_URL}/book_series/shelves/${username}?only_started=${onlyStarted}&search=${search}&limit=${limit}&offset=${offset}`,
    GET_SERIES_SHELF: (seriesId, username) => `${BASE_BACKEND_URL}/book_series/${seriesId}/shelf?username=${username}`,
    GET_ALL_SERIES: (searchQuery=null) => `${BASE_BACKEND_URL}/book_series/?search=${searchQuery}`,
    CREATE_BOOK_SERIA: `${BASE_BACKEND_URL}/book_series/`
}

export const AllLinks = {
    socialLinks: SocialLinks,
    reviews: Reviews,
    users: Users,
    books: Books,
    templateQuotes: TemporaryQuotes,
    readingSessions: ReadingSessions,
    bookNotes: BookNotes,
    userGoals: UserGoals,
    webSockets: WebSockets,
    bookReviews: BookReviews,
    bookGenres: BookGenres,
    bookPublishers: BookPublishers,
    bookAuthors: BookAuthors,
    challenges: Challenges,
    bookSelections: BookSelections,
    statistics: Statistics,
    changelog: Changelog,
    bookCollections: BookCollections,
    readingCycles: ReadingCycles,
    geography: Geography,
    readingStreaks: ReadingStreak,
    bookSeries: BookSeries
}