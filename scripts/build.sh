#!/bin/bash

# Build script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Navigate to frontend directory and build the React application
cd frontend
npm run build

# Return to root directory
cd ..

echo "Build complete."
