# Walkthrough: Internet Search Application (RSS Based)

I have successfully built the search application using an RSS-based approach. This ensures the app is completely free and works when hosted on external platforms (bypassing NewsAPI restrictions).

## Project Structure
The project is located at: `ContentSearchApplicationInternetSearchBased`

- **`backend/`**: Java 8 + Spring Boot application.
  - Uses **Jsoup** to fetch and parse the Google News RSS feed.
  - Supports keyword search and country-based results (IN, US, GB, AU, CA).
- **`frontend/`**: React + Vite application.
  - Re-uses the premium card-based UI.
  - Includes the requested **Red Disclaimer** in the header.

## Features Implemented
- [x] **Keyword Search**: Reliable internet-wide search via Google News RSS.
- [x] **Location Filtering**: Dynamic results based on selected regions.
- [x] **Card UI**: Clean, responsive layout for article results.
- [x] **Red Disclaimer**: Clearly visible next to the application title.

## How to Verify
I have already started the servers for you in the background:
- **Backend**: Running on [http://localhost:8080](http://localhost:8080)
- **Frontend**: Running on [http://localhost:5173](http://localhost:5173)

### Steps to Verify
1. Open your browser and navigate to [http://localhost:5173/](http://localhost:5173/).
2. You should see "Technology" news by default.
3. Check the header for the red disclaimer text.
4. Try searching for a specific topic (e.g., "Web Development").
5. Change the location filter to "India" and search again to see region-specific results.

## Next Steps for Hosting
This version of the application is now ready to be deployed to free hosting sites like **Render** (for the jar) and **Vercel** (for the frontend).
