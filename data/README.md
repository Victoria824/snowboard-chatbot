# Mock Dataset for Snowboard Recommendation Chatbot

This directory contains comprehensive mock datasets for the snowboard recommendation chatbot.

## Files

### 1. `mock-dataset.json` - Complete Dataset
A comprehensive dataset containing:
- **11 snowboards** with detailed specifications
- **User profiles** and conversation history
- **Conversation templates** for different scenarios
- **Recommendation rules** for matching logic
- **Brand information** and company details
- **Terrain types** and difficulty levels
- **Size guide** for height/weight recommendations
- **Analytics data** for insights

### 2. `mock-data-simple.json` - Simplified Dataset
A streamlined version containing:
- **11 snowboards** with basic specifications
- **Conversation templates** for chat flow
- **Recommendation rules** for matching logic

## Dataset Structure

### Snowboards
Each snowboard includes:
```json
{
  "id": "unique_identifier",
  "name": "Board Name",
  "brand": "Brand Name",
  "price": 599,
  "image": "https://example.com/image.jpg",
  "description": "Detailed description",
  "purchaseUrl": "https://retailer.com/product",
  "specs": {
    "length": "155cm",
    "flex": "Medium",
    "shape": "True Twin",
    "skillLevel": "Intermediate"
  }
}
```

### Conversation Templates
Pre-defined messages for different conversation stages:
```json
{
  "id": "greeting",
  "message": "Welcome message...",
  "keywords": ["beginner", "intermediate"]
}
```

### Recommendation Rules
Matching criteria for different user preferences:
```json
{
  "beginner": {
    "flex": ["Soft"],
    "priceRange": [200, 400],
    "terrain": ["Groomers"]
  }
}
```

## Usage Examples

### Loading the Dataset
```typescript
import mockData from './data/mock-data-simple.json';

// Access snowboards
const snowboards = mockData.snowboards;

// Access conversation templates
const templates = mockData.conversationTemplates;

// Access recommendation rules
const rules = mockData.recommendationRules;
```

### Filtering Snowboards
```typescript
// Filter by skill level
const beginnerBoards = snowboards.filter(
  board => board.specs.skillLevel === 'Beginner'
);

// Filter by price range
const budgetBoards = snowboards.filter(
  board => board.price >= 300 && board.price <= 600
);

// Filter by riding style
const freestyleBoards = snowboards.filter(
  board => board.specs.shape.includes('Twin')
);
```

### Using Recommendation Rules
```typescript
const userSkill = 'beginner';
const rules = mockData.recommendationRules[userSkill];

const recommendedBoards = snowboards.filter(board => {
  return rules.flex.includes(board.specs.flex) &&
         board.price >= rules.priceRange[0] &&
         board.price <= rules.priceRange[1];
});
```

## Data Sources

- **Snowboard specifications**: Based on real snowboard models from major brands
- **Pricing**: Current market prices (as of 2024)
- **Images**: Unsplash stock photos (placeholder URLs)
- **Purchase URLs**: Real retailer links (Amazon, REI, brand websites)
- **Brand information**: Accurate company details and founding years

## Customization

### Adding New Snowboards
```json
{
  "id": "12",
  "name": "New Board",
  "brand": "Brand Name",
  "price": 499,
  "image": "https://example.com/image.jpg",
  "description": "Board description",
  "purchaseUrl": "https://retailer.com/product",
  "specs": {
    "length": "156cm",
    "flex": "Medium",
    "shape": "Directional Twin",
    "skillLevel": "Intermediate"
  }
}
```

### Adding New Conversation Templates
```json
{
  "id": "custom_question",
  "message": "Your custom message here",
  "keywords": ["keyword1", "keyword2"]
}
```

### Modifying Recommendation Rules
```json
{
  "custom_skill_level": {
    "flex": ["Custom Flex"],
    "priceRange": [100, 500],
    "terrain": ["Custom Terrain"]
  }
}
```

## Integration with Chatbot

The datasets are designed to work seamlessly with the existing chatbot logic:

1. **Load data** into your recommendation engine
2. **Use conversation templates** for consistent messaging
3. **Apply recommendation rules** for filtering
4. **Display snowboard cards** with real purchase links

## Future Enhancements

- Add more snowboard brands and models
- Include user reviews and ratings
- Add seasonal availability data
- Include board comparison features
- Add size calculator integration
- Include video reviews and demos

## Notes

- All prices are in USD
- Images are placeholder URLs from Unsplash
- Purchase URLs point to real retailers
- Data is updated regularly to reflect current market conditions
- All specifications are based on manufacturer data
