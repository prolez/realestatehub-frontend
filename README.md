# RealEstateHub - Real Estate New Build Marketplace

A modern web application that aggregates new build real estate listings from various property developers through web scraping. Built with Angular 12 frontend and Directus headless CMS backend, featuring an interactive map-based interface and powerful content management capabilities.

## Features

- Aggregation of new build property listings from major developers
- Interactive map view using Leaflet.js
- Advanced property search and filtering
- Detailed property listings with comprehensive information
- Responsive design for all devices
- Infinite scroll for smooth browsing experience
- Property favorites system
- Contact forms for inquiries
- Blog section with real estate news and insights

## Technologies

### Frontend
- Angular 12.2.17
- Bootstrap 4.6.2
- Leaflet Maps with clustering
- NgBootstrap
- RxJS
- Material Design components
- Slick Carousel
- Select2 for enhanced dropdowns

### Backend
- Directus Headless CMS v9
  - REST and GraphQL APIs
  - Built-in authentication system
  - Flexible content modeling
  - Real-time data updates
  - Role-based access control
  - File asset management

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (comes with Node.js)
- Angular CLI v12.2.18

## Installation

1. Clone the repository:
```bash
git clone https://github.com/prolez/realestatehub-frontend.git
```

2. Navigate to the project directory:
```bash
cd realestatehub
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## Build

To build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Testing

Run unit tests:
```bash
npm test
```

Run end-to-end tests:
```bash
npm run e2e
```

## Project Structure

- `src/app/components/pages/` - Main page components
- `src/app/components/shared/` - Reusable UI components
- `src/app/services/` - API and data services
- `src/app/interceptors/` - HTTP interceptors
- `src/assets/` - Static assets (images, styles, fonts)

## Features in Detail

### Property Search
- Location-based search
- Price range filters
- Property type filters
- Number of rooms/bedrooms filters
- Map-based search interface

### Property Listings
- Detailed property information
- High-quality images
- Floor plans
- Location details
- Developer information
- Availability status

### Interactive Map
- Clustered markers for better performance
- Custom markers for different property types
- Property preview on marker click
- Geographic search area visualization

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

Released under the [MIT license](LICENSE).
