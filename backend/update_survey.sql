UPDATE survey SET questions = '[
  {
    "id": "q1",
    "text": "What is the capital of France?",
    "type": "multiple_choice",
    "description": "Located in Western Europe, known for the Eiffel Tower",
    "required": true,
    "page": 1,
    "options": ["Paris", "Lyon", "Marseille", "Nice"]
  },
  {
    "id": "q2",
    "text": "What is the capital of Japan?",
    "type": "multiple_choice",
    "description": "Island nation in East Asia, known for technology and culture",
    "required": true,
    "page": 1,
    "options": ["Tokyo", "Osaka", "Kyoto", "Nagoya"]
  },
  {
    "id": "q3",
    "text": "What is the capital of Brazil?",
    "type": "multiple_choice",
    "description": "Largest country in South America, known for Amazon rainforest",
    "required": true,
    "page": 1,
    "options": ["Brasilia", "Rio de Janeiro", "São Paulo", "Salvador"]
  },
  {
    "id": "q4",
    "text": "What is the capital of Australia?",
    "type": "multiple_choice",
    "description": "Continent country in Oceania, known for unique wildlife",
    "required": true,
    "page": 1,
    "options": ["Canberra", "Sydney", "Melbourne", "Brisbane"]
  },
  {
    "id": "q5",
    "text": "What is the capital of Egypt?",
    "type": "multiple_choice",
    "description": "Northeast African country, home to ancient pyramids",
    "required": true,
    "page": 1,
    "options": ["Cairo", "Alexandria", "Giza", "Luxor"]
  },
  {
    "id": "q6",
    "text": "What is the capital of Canada?",
    "type": "multiple_choice",
    "description": "North American country, second largest by area",
    "required": true,
    "page": 2,
    "options": ["Ottawa", "Toronto", "Vancouver", "Montreal"]
  },
  {
    "id": "q7",
    "text": "What is the capital of India?",
    "type": "multiple_choice",
    "description": "South Asian country, known for diverse culture and cuisine",
    "required": true,
    "page": 2,
    "options": ["New Delhi", "Mumbai", "Kolkata", "Chennai"]
  },
  {
    "id": "q8",
    "text": "What is the capital of Germany?",
    "type": "multiple_choice",
    "description": "Central European country, known for engineering and history",
    "required": true,
    "page": 2,
    "options": ["Berlin", "Munich", "Frankfurt", "Hamburg"]
  },
  {
    "id": "q9",
    "text": "What is the capital of Mexico?",
    "type": "multiple_choice",
    "description": "North American country, known for rich culture and cuisine",
    "required": true,
    "page": 2,
    "options": ["Mexico City", "Guadalajara", "Monterrey", "Puebla"]
  },
  {
    "id": "q10",
    "text": "What is the capital of South Korea?",
    "type": "multiple_choice",
    "description": "East Asian country, known for K-pop and technology",
    "required": true,
    "page": 2,
    "options": ["Seoul", "Busan", "Incheon", "Daegu"]
  }
]'
WHERE title = 'World Capitals Quiz';
