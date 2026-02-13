# Lead Genius AI - AI-Powered Lead Generation Platform

A comprehensive AI-powered lead generation and management platform built with React, TypeScript, Firebase, and TailwindCSS.

## 🚀 Features

### Core Functionality
- **Dashboard Analytics**: Real-time overview of lead generation performance
- **Lead Management**: Full CRUD operations for leads with advanced filtering
- **AI-Powered Scoring**: Intelligent lead scoring based on engagement metrics
- **Data Import**: CSV/JSON file import with automatic data mapping
- **Real-time Updates**: Firebase integration for live data synchronization
- **Analytics Reports**: Comprehensive charts and visualizations

### Technical Features
- ⚡ **Firebase Integration**: Real-time database with Firestore
- 📊 **Advanced Charts**: Interactive visualizations using Recharts
- 🎨 **Modern UI**: Built with shadcn/ui and TailwindCSS
- 🔒 **Type-Safe**: Full TypeScript implementation
- 📱 **Responsive Design**: Mobile-first approach
- 🌓 **Dark Mode**: Theme support with next-themes
- 📂 **Data Import**: Support for CSV and JSON datasets (Kaggle-compatible)

## 📦 Installation

### Prerequisites
- Node.js 18+ or Bun
- Firebase account (optional - can run in demo mode)

### Setup Steps

1. **Clone the repository**
   ```bash
   cd lead-genius-ai-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Configure Environment Variables**
   
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

   **Demo Mode (No Firebase required):**
   ```env
   VITE_USE_FIREBASE=false
   ```

   **Production Mode (Firebase enabled):**
   ```env
   VITE_USE_FIREBASE=true
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

   The app will be available at `http://localhost:5173`

## 🔥 Firebase Setup (Optional)

If you want to use Firebase for real-time data synchronization:

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Enable Authentication (optional)
4. Copy your Firebase configuration to `.env`
5. Set `VITE_USE_FIREBASE=true`

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /leads/{leadId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 📊 Data Import

### Importing Datasets

The application supports importing lead data from CSV and JSON files:

1. Navigate to the **Import** page
2. Drag and drop your file or click to browse
3. Supported formats:
   - **CSV**: Must include headers (name, email, company, etc.)
   - **JSON**: Array of objects with lead data

### CSV Format Example

```csv
name,email,company,phone,job_title,industry,company_size,location
John Doe,john@example.com,TechCorp,+1555123456,CEO,Technology,51-200,San Francisco CA
Jane Smith,jane@example.com,HealthCo,+1555987654,CTO,Healthcare,201-500,New York NY
```

### JSON Format Example

```json
[
  {
    "name": "John Doe",
    "email": "john@example.com",
    "company": "TechCorp",
    "phone": "+1555123456",
    "job_title": "CEO",
    "industry": "Technology",
    "company_size": "51-200",
    "location": "San Francisco, CA"
  }
]
```

### Kaggle Datasets

The platform is compatible with various Kaggle CRM and lead datasets. Simply download the dataset and import it through the Import page.

## 🎨 Customization

### Theming

The application uses TailwindCSS with CSS custom properties for theming. Modify `src/index.css` to customize colors:

```css
:root {
  --primary: your-color;
  --secondary: your-color;
  /* ... */
}
```

### Adding New Features

1. Create components in `src/components/`
2. Add pages in `src/pages/`
3. Update routes in `src/App.tsx`
4. Add types in `src/types/`

## 🏗️ Build & Deployment

### Build for Production

```bash
npm run build
# or
bun run build
```

The build output will be in the `dist/` directory.

### Deploy to Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Initialize Firebase:
   ```bash
   firebase init hosting
   ```

3. Deploy:
   ```bash
   npm run build
   firebase deploy
   ```

### Deploy to Other Platforms

The built application is a static site and can be deployed to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Use GitHub Actions
- **AWS S3**: Upload `dist/` to S3 bucket

## 📁 Project Structure

```
lead-genius-ai-main/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── dashboard/   # Dashboard-specific components
│   │   ├── leads/       # Lead management components
│   │   ├── layout/      # Layout components
│   │   └── ui/          # Reusable UI components (shadcn/ui)
│   ├── data/            # Mock data and generators
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities and configuration
│   ├── pages/           # Page components
│   ├── services/        # API and Firebase services
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Application entry point
├── .env                 # Environment variables (create from .env.example)
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## 🧪 Testing

```bash
npm run test
# or
bun test
```

 ## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## 📝 Features Roadmap

- [x] Firebase integration
- [x] Real-time data sync
- [x] CSV/JSON import
- [x] AI-powered lead scoring
- [x] Advanced analytics
- [ ] Email integration
- [ ] CRM integrations (Salesforce, HubSpot)
- [ ] Advanced AI features (GPT integration)
- [ ] Export functionality
- [ ] Team collaboration features

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
- Create an issue on GitHub
- Check the documentation
- Review existing issues

## 🚀 Quick Start Guide

1. **Demo Mode (No setup required)**:
   ```bash
   npm install
   npm run dev
   ```
   The app will run with mock data.

2. **Production Mode with Firebase**:
   - Set up Firebase project
   - Configure `.env` with Firebase credentials
   - Set `VITE_USE_FIREBASE=true`
   - Run `npm run dev`

3. **Import Sample Data**:
   - Download the CSV template from the Import page
   - Add your data
   - Import the file
   - View your leads in the Dashboard

## 💡 Tips

- Use the **Score All Leads** feature to automatically analyze imported leads
- Filter leads by score, status, and source for better organization
- Export leads to CSV for backup or sharing
- Use the AI suggestions to optimize your outreach strategy

---

Built with ❤️ using React, TypeScript, Firebase, and TailwindCSS
