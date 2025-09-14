#!/bin/bash

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Todo App with React, TypeScript, and Tailwind CSS"

# Add remote origin (you'll need to create the repository on GitHub first)
echo "Please create a new repository named 'todo-app' on GitHub (https://github.com/Hoda-Magdy/todo-app)"
echo "Then run: git remote add origin https://github.com/Hoda-Magdy/todo-app.git"
echo "Then run: git push -u origin main"

# Set up git user if not configured
git config user.name "Hoda-Magdy" || true
git config user.email "hoda@example.com" || true
