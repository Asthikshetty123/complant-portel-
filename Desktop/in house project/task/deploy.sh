#!/bin/bash

# Deployment script for Sensokart Ecommerce Platform
# This script helps you deploy updates to your GitHub Pages site

echo "Starting deployment of Sensokart Ecommerce Platform..."

# Add all changes
git add .

# Commit with timestamp
echo "Enter commit message (or press Enter for default):"
read commit_message

if [ -z "$commit_message" ]; then
    commit_message="Update site - $(date)"
fi

git commit -m "$commit_message"

# Push to GitHub
echo "Pushing to GitHub..."
git push origin main

echo "Deployment complete!"
echo "Your site will be available at: https://Asthikshetty123.github.io/tesk/"
echo "Note: It may take a few minutes for changes to appear live."