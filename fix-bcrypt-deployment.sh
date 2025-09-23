#!/bin/bash

# Script to fix bcrypt deployment issues for Render
echo "Fixing bcrypt deployment issues..."

# Rebuild bcrypt for Linux platform
echo "Rebuilding bcrypt for Linux platform..."
npm rebuild bcrypt --platform=linux --arch=x64

# Build the TypeScript project
echo "Building TypeScript project..."
npm run build

echo "Bcrypt fix applied. You can now deploy to Render."