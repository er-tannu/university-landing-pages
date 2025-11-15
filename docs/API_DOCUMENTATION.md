# API Documentation

## Base URL
Replace with your Pipedream workflow URLs

## Endpoints

### 1. Get University Information
**GET** `/api/university/{id}`

**Parameters:**
- `id` (string): University identifier (lpu, thapar)

**Response:**
```json
{
  "id": "lpu",
  "name": "Lovely Professional University",
  "location": {
    "city": "Phagwara",
    "state": "Punjab"
  },
  "established": 2005,
  "ranking": {
    "nirf_2024": 25
  }
}
```

### 2. Get Courses List
**GET** `/api/courses`

**Response:**
```json
{
  "courses": [
    {
      "id": "btech-cse",
      "name": "B.Tech Computer Science",
      "duration": "4 years",
      "feePerYear": 180000
    }
  ]
}
```

### 3. Get Course Details (Nested)
**GET** `/api/course/{courseId}/details`

**Response:**
```json
{
  "course": {
    "id": "btech-cse",
    "name": "B.Tech CSE",
    "fees": {
      "tuitionPerYear": 180000,
      "hostelPerYear": 60000
    },
    "placements": {
      "averagePackage": 750000,
      "topRecruiters": [
        {
          "name": "Google",
          "packages": [6400000, 5800000]
        }
      ]
    }
  }
}
```

### 4. Get Placement Statistics (Nested)
**GET** `/api/placements/{year}`

**Response:**
```json
{
  "year": 2024,
  "overview": {
    "totalStudents": 5000,
    "averagePackage": 750000
  },
  "departmentWise": [
    {
      "department": "Computer Science",
      "topRecruiters": [
        {
          "company": "Google",
          "studentsHired": 25
        }
      ]
    }
  ]
}
```

### 5. Submit Lead Form
**POST** `/api/leads/submit`

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "state": "Punjab",
  "courseInterested": "B.Tech",
  "intakeYear": "2025",
  "consent": true,
  "university": "lpu"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you! We will contact you soon.",
  "leadId": "LEAD-2025-001234"
}
```

## Error Responses

**400 Bad Request**
```json
{
  "success": false,
  "error": "Missing required fields"
}
```

**500 Internal Server Error**
```json
{
  "success": false,
  "error": "Server error"
}
```