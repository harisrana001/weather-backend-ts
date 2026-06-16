Decision Log

How to read this document
Each entry covers one technical decision made during the project.
Format: the decision, the alternatives I considered, why I chose this,
and what I would do differently at scale.


 D1- Expo Managed Workflow vs Bare React Native

Decision: 
Used Expo managed workflow with expo router for the mobile client.

 Alternatives considered:
•	 Bare React Native:

 More control over native code, but requires Android Studio/Xcode setup for every dependency. No 
custom native modules were  needed here so this control has no value.

Why I choose this:
Expo managed workflow removes native build complexity entirely during development. Since the brief has no requirements that need custom native code, there was no reason to pay the bare workflow's setup cost.

What I’d change in scale/in production
The managed workflow holds up well at scale for most apps. I'd only migrate to bare workflow if a specific native SDK became necessary that Expo's ecosystem doesn't cover.

D2- TypeScript vs JavaScript

Decision: 
Used TypeScript throughout both the backend and mobile client.

Alternatives considered:
•	  Plain JavaScript: Faster to write initially, no compiler setup needed.
  
Why I choose this:
The TypeScript  catches error at compile time rather than at runtime which JavaScript does and also for bigger projects, TypeScript is far better than JavaScript

What I’d change in scale/in production
TypeScript scales well as-is because it is best fir for large scale projects compared to JavaScript

D3- State Management

Decision: 
Used TanStack Query for server state and React useState/AsyncStorage for local state. 

Alternatives considered:
•	 Zustand:
Good fit for lightweight global state, but there is no meaningful shared client state that doesn't already live in AsyncStorage or come from the API.

Why I choose this:
React Query handles caching, revalidation, loading states, and error states for remote data, eliminating a large amount of manual useState/useEffect logic. 

What I’d change in scale/in production:
This approach scales cleanly. If the app added user accounts and cross-device sync, I'd add Zustand for the auth slice specifically, not as a replacement for React Query but alongside it, each handling the state domain it's suited for.

D4- Navigation Structure

Decision: 
Used expo-router with a (tabs) group for the three main screens (Home, Search, Favourites) and a separate /weather/[query] route for the detail screen.

Alternatives considered:
•	 React native with a custom tab navigator:
  More explicit control, but significantly more boilerplate for the same result. 

Why I choose this:
File-based routing made the navigation structure visible in the folder tree without reading any configuration code. 

What I’d change in scale/in production:
Expo-router's typed routes feature would be the first addition. It catches navigation errors at compile time rather than runtime. The tab structure itself scales fine. 

D5- Backend Caching Strategy

Decision: 
Implemented in-memory TTL cache on the Node.js backend with a 10-minute expiry for weather data and a 2-minute (120 second) expiry for city search results.

Alternatives considered:
•	No caching:
  No caching: Every app request hits Open-Meteo directly. Open-Meteo is free with no hard rate limits, but caching still reduces latency on repeated requests
 
Why I choose this:
Open-Meteo requires no API key and has no strict quota, so the primary motivation for caching here is latency, not quota protection. Weather data doesn't change meaningfully within 10 minutes, so the TTL is a reasonable freshness trade-off. Search results use a shorter 2-minute TTL since city data changes rarely but users may search the same term quickly.

What I’d change in scale/in production:
In-memory cache is lost on server restart and doesn't share state across multiple instances. At the point where the backend scales horizontally or needs persistence across deploys, Redis becomes the right approach.

D6- Backend Structure and Weather Data Source

Decision: 
Built the backend as a normalisation layer using Open-Meteo for forecast data and Open-Meteo's geocoding API for city search and coordinate resolution. Reverse geocoding (GPS coordinates to city name) is handled on the mobile client using expo-location's reverseGeocodeAsync(), not the backend.

Alternatives considered:
•	  WeatherApi.com
Requires an API key, introducing a secret that must be protected and rotated. Free tier limits forecast to 3 days.
•	 OpenWeatherMap
Also requires an API key. Free tier delivers forecasts  in 3-hour intervals requiring manual aggregation to produce daily summaries. More complexity for less data.
•	 Pure proxy with no normalization
 Would couple the mobile client directly to Open-Meteo's response shape. Any upstream change would
  require mobile client updates.

Why I choose this:
Open-Meteo is fully free, requires no API key, and returns clean daily forecast data that maps directly to the app's data model.

What I’d change in scale/in production:
At scale, I'd add logging around the normalisation step that flags when expected fields are missing or of an unexpected type (e.g. current.temperature_2m is undefined), so shape changes in the upstream API surface as alerts rather than silent NaN/undefined values reaching the mobile client. 

D7- Offline and Data persistence strategy

Decision: 
Persisted the last successfully fetched weather response for the user's location in AsyncStorage. If the app loads offline, it displays the cached data with a banner showing how many hours ago it was saved.

 Alternatives considered:
•	No offline support
 Show an error and nothing else.

Why I choose this:
AsyncStorage is already a dependency for favourites, so persisting the last weather object costs almost nothing. The user gets useful information while the UI is honest about the data's age via the offline banner. 

What I’d change in scale/in production:
The current approach is intentionally minimal. The natural next step would be persisting weather data per city rather than only for the current location, so all favourites are available offline. 

D8- Error handling strategy

Decision: 
Errors are caught and normalised at the backend service layer into a consistent JSON envelope . 
 
 Alternatives considered:
•	  HTTP status codes only
   React Query's error object becomes a generic "fetch failed" without a message unless the response body is manually  parsed on the client side.

Why I choose this:
A consistent envelope means the mobile client always knows where to find the error message regardless of failure type. The backend catches upstream errors, maps them to human-readable messages, and returns them in a predictable shape. 

What I’d change in scale/in production:
I'd add structured error codes alongside messages (e.g. CITY_NOT_FOUND, UPSTREAM_TIMEOUT) so the mobile client can make programmatic decisions. For instance, not showing a retry button for CITY_NOT_FOUND  since retrying won't help. The envelope structure supports this addition without any breaking changes.

D9- Folder Structure

Decision: 
Separated backend and mobile client into distinct repositories. Mobile client uses a src/ folder with subfolders by type(api, components, hooks, types, constants). Backend uses a layered architecture (routes → controllers → services → middleware).

 Alternatives considered:
•	  Feature based folder structure(src/weather/, src/search/):
 Better  for large apps where features are numerous and mostly independent.  At this scale there are only two features, and grouping by type is  faster to navigate.

•	 Flat structure:
 Works for very small projects but breaks down quickly as files accumulate.

Why I choose this:
Grouping by type is faster to navigate at this project's scale. The backend's layered architecture enforces a clear dependency direction. Routes know nothing about data fetching, services know nothing about HTTP. 

What I’d change in scale/in production:
Feature-based folders become the right call once the feature count exceeds around five. At that point, having all hooks in one flat hooks/ folder is harder to navigate than co-locating weather/hooks/ and search/hooks/ with their feature code. The current structure supports that migration cleanly since the layer boundaries are already well-defined.

D10 – Used expo-rouer for navigation rather than React Navigation directly 
Decision: 
Used Expo 54 instead of Expo 56
Alternatives considered:
•	 Expo 56:
  Expo 56 is the latest expo version with latest UI updates and performance

Why I choose this:
Expo 54 is the latest version that works on android and ios application “Expo Go”. For Expo 56, it will need a build to run on android and require apple developer program to build an .ipa

What I’d change in scale/in production:
I will switch to Expo 56 because latest apps will be in 56 and Expo 54 will be outdated after sometime


