# 📚 Book Finder

A beautiful and modern book search application built with React and Tailwind CSS. Discover and explore books from the Google Books API with an elegant, responsive design.

![Book Finder](https://img.shields.io/badge/Book-Finder-blue.svg)
![React](https://img.shields.io/badge/React-19.1.1-blue.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8.svg)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646cff.svg)

## ✨ Features

- 🔍 **Smart Search** - Search books by title, author, or genre
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎨 **Beautiful UI** - Modern design with glassmorphism effects
- ⚡ **Fast & Smooth** - Built with Vite for instant hot module replacement
- 🌈 **Animated Background** - Dynamic gradient background with floating effects
- 📚 **Rich Book Data** - View book covers, titles, authors, and publication dates
- 🔄 **Real-time Search** - Instant results from Google Books API

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd book-finder
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📖 Usage

1. **Search for Books**: Enter any book title, author name, or genre in the search bar
2. **View Results**: Browse through the responsive grid of book cards
3. **Hover Effects**: Hover over book cards to see elegant animations
4. **Responsive Layout**: The grid automatically adjusts based on your screen size:
   - Mobile: 1 column
   - Tablet: 2-3 columns
   - Desktop: 4-5 columns

## 🛠️ Built With

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Google Books API** - Book data source

## 📁 Project Structure

```
book-finder/
├── src/
│   ├── Components/
│   │   └── BookCard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🎨 Customization

### Colors
Modify the gradient colors in `src/App.jsx`:
```jsx
// Background gradient
className="bg-gradient-to-br from-indigo-500 via-pink-500 to-orange-400"

// Title gradient
className="bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300"
```

### Grid Layout
Adjust the responsive grid columns in `src/App.jsx`:
```jsx
className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
```

## 📱 Responsive Breakpoints

- `sm`: 640px and up (2 columns)
- `md`: 768px and up (3 columns)
- `lg`: 1024px and up (4 columns)
- `xl`: 1280px and up (5 columns)

## 🚀 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Features in Detail

### Search Functionality
- Real-time search with Google Books API
- Enter key support for quick searching
- Loading states during API calls
- Error handling for failed requests

### Visual Design
- Glassmorphism effects with backdrop blur
- Smooth animations and transitions
- Hover effects on interactive elements
- Animated gradient background
- Floating book icons for visual interest

### User Experience
- Empty state messages
- Loading indicators
- Result count display
- Responsive card layout
- Smooth scrolling

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Google Books API](https://developers.google.com/books) for providing book data
- [React](https://react.dev/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility classes
- [Vite](https://vitejs.dev/) for the fast development experience

## 📞 Contact

For questions or suggestions, please open an issue on GitHub.

---

Made with ❤️ using React + Vite
