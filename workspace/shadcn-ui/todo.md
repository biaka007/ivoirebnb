# Airbnb Clone pour Côte d'Ivoire - MVP Todo

## Project Overview
Create a rental booking platform specifically for Côte d'Ivoire with property listings, search functionality, and booking system.

## Core Features to Implement
1. **Homepage** - Hero section with search bar, featured properties
2. **Property Listings** - Grid view of available properties
3. **Property Details** - Individual property page with photos, amenities, booking
4. **Search & Filters** - Search by city, price range, property type
5. **Booking System** - Simple booking form and confirmation
6. **User Interface** - Responsive design with Ivorian cities and culture

## Files to Create/Modify

### 1. src/pages/Index.tsx
- Hero section with search functionality
- Featured properties section
- Popular destinations in Côte d'Ivoire (Abidjan, Yamoussoukro, Bouaké, etc.)

### 2. src/pages/PropertyDetails.tsx
- Property image gallery
- Property information and amenities
- Booking form with date picker
- Host information

### 3. src/pages/SearchResults.tsx
- Property grid with filters
- Search results display
- Pagination

### 4. src/components/PropertyCard.tsx
- Individual property card component
- Image, title, price, rating display

### 5. src/components/SearchBar.tsx
- Location search with Ivorian cities
- Date picker for check-in/check-out
- Guest counter

### 6. src/components/BookingForm.tsx
- Date selection
- Guest information
- Price calculation
- Booking confirmation

### 7. src/data/properties.ts
- Mock data for properties in Côte d'Ivoire
- Include major cities: Abidjan, Yamoussoukro, Bouaké, San-Pédro, Daloa

### 8. src/data/cities.ts
- List of major Ivorian cities for search functionality

## Tech Stack
- React + TypeScript
- Shadcn/UI components
- Tailwind CSS
- React Router for navigation
- Date picker for booking dates

## Implementation Priority
1. Create mock data for properties and cities
2. Build homepage with hero and search
3. Create property card component
4. Implement search results page
5. Build property details page
6. Add booking functionality

## Design Considerations
- Use warm colors reflecting Ivorian culture (orange, green, white)
- Include French language support
- Mobile-first responsive design
- High-quality property images
- Clear pricing in CFA Francs (XOF)