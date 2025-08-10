#!/bin/bash

# Test script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Run backend tests
cd backend
npm test

# Run frontend tests
cd ../frontend
npm test

# Return to root directory
cd ..

echo "Testing complete."
