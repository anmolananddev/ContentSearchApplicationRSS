# Internet Search Application Implementation Plan (RSS-Based)

# Goals
Build a version of the Content Search application that is **completely free**, avoids NewsAPI's "localhost" restriction, and can be hosted on free platforms like Render and Vercel. 

Instead of a restricted API, this version will use **RSS Feeds** (specifically Google News RSS) which are public, free, and provide global search coverage.

## Proposed Changes

### Backend (Java 8 + Spring Boot)
- **Tooling**: Use **Jsoup** or a standard XML parser to read the Google News RSS feed.
- **Service**: `SearchService` will construct an RSS URL like:
  `https://news.google.com/rss/search?q={keyword}&ceid={CountryCode}:{LanguageCode}`
- **Models**: Simple POJOs to map RSS `<item>` tags (title, link, pubDate, description).
- **Endpoint**: `/api/search?q={keyword}&country={country}`
- **Hosting**: Deployable to **Render** as a JAR or via Docker.

### Frontend (React JS)
- **UI**: Re-use the existing card-based layout and modern design.
- **Search Logic**: Update `fetch` calls to point to the new backend endpoint.
- **Filtering**:
  - **Location**: Map user selections (e.g., "India", "USA") to the RSS `ceid` parameter.
  - **Dynamic Sources**: Since RSS is a general search, "Sources" will be the publisher's name extracted from the RSS item title (e.g., "India Today", "CNN").
- **Hosting**: Deployable to **Vercel** or **Netlify**.

## User Review Required
> [!NOTE]
> **Why RSS?**: Traditional search APIs (Google/Bing) either cost money or require complex setup with credit cards. RSS feeds are a powerful "hack" to get search results via standard HTTP requests for free and forever.

## Verification Plan
### Automated Tests
- Mock the RSS response to verify the parsing logic in Java.
- Verify that the `/api/search` endpoint correctly constructs the Google News URL.

### Manual Verification
1. Run backend locally and check `/api/search?q=space`.
2. Confirm the returned JSON contains titles, links, and dates.
3. Verify the React Frontend renders the cards correctly.
4. Deploy to Render/Vercel and confirm it works across different origins.
