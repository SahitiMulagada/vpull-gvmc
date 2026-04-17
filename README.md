# VPULL - Visakhapatnam Public Urban Living Lab

**A comprehensive digital governance platform powering citizen engagement and municipal service delivery for the Greater Visakhapatnam Municipal Corporation (GVMC), Andhra Pradesh, India.**

> **2025 Mayors Challenge Winner** - VPULL was selected among the **Top 25 cities globally** and exhibited at **Colombia and New York** as part of Bloomberg Philanthropies' 2025 Mayors Challenge, recognizing its innovative approach to urban governance and civic participation.

---

## Table of Contents

- [Overview](#overview)
- [Social Impact](#social-impact)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Accessibility & Inclusivity](#accessibility--inclusivity)
- [Security](#security)
- [License](#license)

---

## Overview

VPULL (Visakhapatnam Public Urban Living Lab) is a full-stack digital platform designed to transform how citizens interact with their local government. Currently live and serving the **Greater Visakhapatnam Municipal Corporation (GVMC)**, VPULL bridges the gap between municipal administration and the public by providing transparent access to government data, services, and civic participation opportunities.

The platform brings together municipal dashboards, waste management systems, citizen volunteering, partner collaboration, GIS mapping, and real-time data visualization into a single unified portal --- enabling data-driven governance and active citizen participation in shaping their city.

---

## Social Impact

### Transforming Urban Governance

VPULL is not just a technology platform --- it is a catalyst for social change in urban India. Its impact spans multiple dimensions:

#### Civic Participation & Democratic Engagement
- **Citizen Idea Submission** --- Residents can directly submit ideas and proposals for urban improvement, creating a bottom-up governance model where community voices shape policy decisions.
- **Volunteer Mobilization** --- The platform connects willing citizens with volunteering opportunities, building a culture of civic responsibility and community service.
- **Partner Ecosystem** --- NGOs, corporates, academic institutions, and community organizations collaborate through structured partnerships, pooling resources for greater collective impact.

#### Environmental Sustainability
- **Swachh (Clean) Andhra Initiatives** --- VPULL powers multiple cleanliness and sanitation campaigns:
  - **ODF++ (Open Defecation Free)** --- Tracking and sustaining open defecation free status across wards
  - **Plastic-Free Campaign** --- Driving awareness and action toward eliminating single-use plastics
  - **Source Segregation** --- Promoting waste segregation at source for effective recycling
  - **Swachh Varotsavalu & Swachha Sankalpam** --- Annual cleanliness drives engaging thousands of citizens
- **Online Waste Management System (OWMS)** --- Digitizing and streamlining the entire waste management lifecycle for the city

#### Government Transparency & Accountability
- **Real-time Dashboards** --- Public-facing dashboards for municipal services, e-works, property tax, and integrated municipal administration provide unprecedented transparency into government operations.
- **Tender Listings** --- Open access to government tenders promotes fair competition and reduces corruption.
- **Data Tools & Reports** --- Citizens can access data, reports, and analytics about their city's performance.

#### Digital Inclusion
- **Bilingual Support** --- Full English and Telugu (తెలుగు) language support ensures the platform is accessible to the local population regardless of language preference.
- **Font Size Accessibility** --- Adjustable font sizes cater to users with visual impairments.
- **Mobile-Responsive Design** --- Optimized for mobile devices, ensuring access for citizens who primarily use smartphones.

#### Measurable Outcomes
- Serving the population of **Greater Visakhapatnam**, one of India's fastest-growing smart cities
- Digitized municipal service delivery across **multiple ULBs (Urban Local Bodies)**
- Enabled structured citizen-government collaboration through the partner and volunteer ecosystem
- Provided transparent access to municipal data through **5+ real-time public dashboards**

### Global Recognition
VPULL's approach to participatory urban governance earned recognition at the **2025 Bloomberg Philanthropies Mayors Challenge**, where it was exhibited among the **Top 25 cities worldwide** in **Colombia and New York** --- validating its model as a replicable solution for cities globally.

---

## Key Features

### Public Portal
- **Homepage Dashboard** --- Real-time city statistics, leadership information, news, and tenders
- **Initiative Tracking** --- Detailed pages for ongoing cleanliness and sustainability campaigns
- **GIS Mapping** --- Interactive geographic visualization of city data using Leaflet
- **Image & Video Gallery** --- Masonry-layout media galleries showcasing city initiatives
- **Events & Reports** --- Access to upcoming events, published reports, and guidelines
- **FAQ & Contact** --- Citizen support and frequently asked questions

### Dashboards
- **E-Works Dashboard** --- Track infrastructure and public works projects
- **Integrated MAUD Dashboard** --- Municipal Administration and Urban Development metrics
- **Municipal Services Dashboard** --- Service delivery performance tracking
- **OWMS Dashboard** --- Online Waste Management System monitoring
- **Property Tax Dashboard** --- Revenue and tax collection analytics

### Citizen Engagement
- **Submit Ideas** --- Platform for citizens to propose urban improvement ideas
- **Volunteer Registration** --- Sign up for civic volunteering opportunities
- **Stakeholder Roles** --- Understanding how different stakeholders can contribute
- **Why Join** --- Compelling case for civic participation

### Partner Management
- **Partner Directory** --- Registry of collaborating organizations
- **Partner Dashboard** --- Dedicated dashboard for partner organizations
- **Campaign Management** --- Create and manage awareness campaigns
- **Contribution Tracking** --- Monitor partner contributions and impact
- **Ideaspace** --- Collaborative ideation platform
- **Volunteer Directory** --- Manage and discover volunteers

### Administration
- **Role-based Access Control** --- Granular permissions for different user types
- **Request Auditing** --- Complete audit trail of all system interactions
- **Session Management** --- Secure MySQL-backed session handling
- **File Management** --- AWS S3-integrated document and media storage

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router |
| **React 18** | UI component library |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations and transitions |
| **Leaflet** | Interactive GIS mapping |
| **Radix UI** | Accessible UI primitives |
| **SWR** | Data fetching and caching |
| **LightGallery** | Image gallery |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js + Express** | Server runtime and API framework |
| **MySQL** | Primary database |
| **JWT (RS256)** | Authentication and authorization |
| **AWS S3** | Cloud file storage |
| **Razorpay** | Payment gateway integration |
| **Helmet** | Security headers |
| **Multer** | File upload handling |

### Infrastructure
| Technology | Purpose |
|---|---|
| **AWS S3** | Static assets and file storage |
| **MySQL Sessions** | Server-side session management |
| **Telegram API** | Production alerts and notifications |
| **Exotel** | SMS and telecom integration |

---

## Project Structure

```
vpull/
├── app/                    # Next.js App Router (pages & routes)
│   ├── about/              # About GVMC section
│   ├── dashboards/         # Public dashboards (5 modules)
│   ├── get-involved/       # Citizen engagement pages
│   ├── initiatives/        # Swachh AP campaign pages
│   ├── media/              # Media and news content
│   ├── partners/           # Partner management portal
│   ├── projects/           # Projects and success stories
│   ├── resources/          # Data tools, maps, reports
│   ├── page.tsx            # Homepage
│   └── layout.tsx          # Root layout
├── components/             # Reusable React components
│   ├── common/             # Header, footer, breadcrumbs
│   ├── map/                # Leaflet GIS components
│   ├── partner/            # Partner portal components
│   └── ui/                 # Radix UI primitives
├── contexts/               # React context providers
│   ├── LanguageContext.tsx  # Bilingual support (EN/TE)
│   ├── ThemeContext.tsx     # Multi-theme support
│   └── FontSizeContext.tsx  # Accessibility
├── server/                 # Express.js backend
│   ├── api/                # REST API modules
│   ├── app/                # Application routes
│   └── ds-services/        # Data services
├── utils/                  # Server-side utilities
├── config/                 # Configuration files
├── data/                   # Static data (JSON)
├── public/                 # Static assets
├── styles/                 # CSS stylesheets
└── nodeapp.js              # Express server entry point
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** or **yarn**
- **MySQL** database instance
- **AWS S3** bucket (for file storage)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd vpull

# Install dependencies
npm install

# Configure environment
# Update config files in /config directory (see Configuration section)
```

### Development

```bash
# Start Next.js development server (port 3000)
npm run dev

# Start Express backend server (port 4901)
node nodeapp.js
```

### Production Build

```bash
# Build static frontend
npm run build

# Start production server (serves static files + API)
node nodeapp.js
```

---

## Configuration

Configuration files are located in the `/config` directory:

| File | Purpose |
|---|---|
| `app.config.json` | Main app settings, ports, JWT, session config |
| `aws-s3.config.json` | AWS S3 bucket credentials and region |
| `hdfc.razorpay.config.json` | Payment gateway configuration |
| `vcmeeting.config.json` | Video conferencing API settings |
| `ds-services.config.json` | Data services configuration |

Key settings in `app.config.json`:
- **Port**: Default `4901` for the Express server
- **JWT**: RS256 algorithm with 180-minute token expiry
- **Sessions**: MySQL-backed with 30-minute TTL
- **Logging**: Configurable debug levels with audit trail

---

## Deployment

The application follows a two-tier deployment model:

1. **Frontend**: Next.js compiles to static HTML/CSS/JS in the `out/` directory
2. **Backend**: Express.js serves static files and provides REST APIs on port 4901

```
[Client Browser] --> [Express.js Server :4901]
                         ├── Static Files (out/)
                         ├── REST API (/apiv1)
                         ├── MySQL Database
                         └── AWS S3 (File Storage)
```

---

## Accessibility & Inclusivity

VPULL is built with inclusivity at its core:

- **Bilingual Interface** --- Full English and Telugu language support with real-time switching
- **Adjustable Font Size** --- User-controlled text sizing for visual accessibility
- **Responsive Design** --- Mobile-first approach ensuring access across all devices
- **Multiple Themes** --- 7+ theme variants for visual comfort and preference
- **Semantic HTML** --- Standards-compliant markup for screen reader compatibility

---

## Security

- **JWT Authentication** with RS256 encryption
- **Helmet.js** security headers
- **Express Brute** rate limiting and brute-force protection
- **Input Validation** via express-validator
- **XSS Protection** with dedicated sanitization
- **CORS Policy** enforcement
- **Request Auditing** for complete traceability
- **Secure Session Management** with MySQL-backed store

---

## Built By

**itihas-projects** --- A collaborative initiative building digital solutions for governance and social impact.

---

## License

Proprietary. All rights reserved.

---

<p align="center">
  <strong>VPULL</strong> --- Empowering Citizens, Transforming Governance
  <br/>
  Live for Greater Visakhapatnam Municipal Corporation (GVMC)
  <br/>
  <em>Top 25 Global Finalist --- 2025 Bloomberg Philanthropies Mayors Challenge</em>
</p>
