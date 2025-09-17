# 🏂 Snowboard Recommendation Chatbot

A Next.js-based snowboard recommendation chatbot that helps users find their perfect snowboard through an interactive conversation.

## Features

- **Interactive Chat Interface**: Real-time conversation with typing indicators
- **Smart Recommendations**: AI-powered snowboard suggestions based on user preferences
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, modern interface with Tailwind CSS
- **Mock Data**: Comprehensive snowboard database with 11+ boards

## Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **State Management**: React Hooks

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## How It Works

1. **Start the conversation**: The chatbot asks about your skill level
2. **Answer questions**: Provide information about:
   - Skill level (beginner, intermediate, advanced, expert)
   - Riding style (freestyle, freeride, all-mountain, powder)
   - Physical attributes (height, weight)
   - Budget range
3. **Get recommendations**: Receive personalized snowboard suggestions
4. **View details**: See board specifications, prices, and descriptions

## Project Structure

```
snowboard-chatbot/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
├── components/
│   ├── ChatInterface.tsx    # Chat UI component
│   └── ProductRecommendations.tsx # Product display component
├── data/
│   └── snowboards.ts        # Mock snowboard database
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   └── chatLogic.ts         # Chat logic and recommendation engine
└── package.json
```

## Customization

### Adding More Snowboards

Edit `data/snowboards.ts` to add more boards to the database:

```typescript
{
  id: 'unique-id',
  name: 'Board Name',
  brand: 'Brand',
  price: 599,
  image: '/path/to/image',
  description: 'Board description',
  specs: {
    length: '155cm',
    flex: 'Medium',
    shape: 'True Twin',
    skillLevel: 'Intermediate'
  }
}
```

### Modifying Chat Logic

Edit `utils/chatLogic.ts` to customize the conversation flow and recommendation logic.

### Styling

The app uses Tailwind CSS. Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'snow-blue': '#4A90E2',
      'snow-white': '#F8FAFC',
      'snow-gray': '#64748B',
    },
  },
}
```

## Future Enhancements

- [ ] Backend API integration
- [ ] Real AI/ML recommendation engine
- [ ] User accounts and saved preferences
- [ ] Board comparison feature
- [ ] Integration with snowboard retailers
- [ ] Advanced filtering options
- [ ] Board reviews and ratings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.
