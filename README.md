# Airbnb Clone Architecture

This project is built using React (with Vite as the bundler) and focuses on modular, component-based UI development.

## Component Hierarchy

The following Mermaid diagram illustrates the component architecture of this Airbnb clone:

```mermaid
graph TD
    App[App.jsx - Main Application Container]
    
    %% Header & Navigation
    Header[Header.jsx - Top Navigation]
    StickyNav[StickyNav.jsx - Scroll-activated Nav]
    
    %% Main Layout Grid
    ListingContainer[Listing Container]
    TitleSection[Listing Title & Share/Save]
    PhotoGrid[PhotoGrid.jsx - Hero Images]
    
    %% Two-Column Layout
    ListingBody[Listing Body - 2 Column Grid]
    ListingMain[Main Content Column]
    Sidebar[Sidebar Column]
    
    %% Main Content Components
    ListingInfo[ListingInfo.jsx - Title & Badges]
    HostInfo[HostInfo.jsx - Host Details]
    Amenities[Amenities.jsx - Facilities List]
    
    %% Sidebar Component
    ReservationCard[ReservationCard.jsx - Sticky Booking Widget]
    
    %% Full Width Bottom Sections
    Reviews[Reviews.jsx - Guest Favourite Layout]
    LocationMap[LocationMap.jsx - Interactive Map]
    ThingsToKnow[ThingsToKnow.jsx - Rules & Policies]
    MoreStays[MoreStays.jsx - Recommendations Carousel]
    
    %% Overlays
    PhotoTour[PhotoTour.jsx - Fullscreen Gallery Overlay]
    Lightbox[Lightbox.jsx - Image Carousel Overlay]
    Footer[Footer.jsx - Page Footer]

    %% Structural Relationships
    App --> Header
    App --> StickyNav
    App --> ListingContainer
    App --> Footer
    App --> PhotoTour
    App --> Lightbox
    
    ListingContainer --> TitleSection
    ListingContainer --> PhotoGrid
    ListingContainer --> ListingBody
    
    ListingBody --> ListingMain
    ListingBody --> Sidebar
    
    ListingMain --> ListingInfo
    ListingMain --> HostInfo
    ListingMain --> Amenities
    
    Sidebar --> ReservationCard
    
    ListingContainer --> Reviews
    ListingContainer --> LocationMap
    ListingContainer --> ThingsToKnow
    ListingContainer --> MoreStays
```

## Data Management

- `data/listingData.js`: A central static data file acting as a mock database. It feeds all the listing details, photos, reviews, and amenities directly into the root `App` component, which then passes them down as props to the child components.
