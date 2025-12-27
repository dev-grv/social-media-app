# Social Media Mini App

A React-based social media mini application that allows users to create and delete posts. Each post includes a title, body content, likes count, and hashtags. The app uses React Context API for global state management and Bootstrap for a responsive and clean user interface.

## Features
- Create a post with title, body, and hashtags
- Like posts
- Delete posts
- Global state management using Context API
- Responsive UI using Bootstrap

## Tech Stack
- React (Functional Components & Hooks)
- Context API
- Bootstrap 5
- JavaScript (ES6+)

## Folder Structure
src/
│── context/
│   └── PostContext.jsx
│── components/
│   ├── CreatePost.jsx
│   └── PostList.jsx
│── App.jsx
│── index.js

## State Management
The Context API is used to manage post data globally. It handles creating posts, deleting posts, and updating likes, which helps avoid prop drilling and keeps the application scalable and easy to maintain.

## Installation & Run
1. Clone the repository  
2. Run `npm install`  
3. Run `npm start`  

## Future Improvements
- Add Context API with Reducer for better state handling
- Edit post functionality
- Persist posts using localStorage

## Author
Gaurav Pandey
