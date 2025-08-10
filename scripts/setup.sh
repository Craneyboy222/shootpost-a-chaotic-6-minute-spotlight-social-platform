#!/bin/bash

# Setup script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Update and install necessary packages
sudo apt-get update && sudo apt-get install -y nodejs npm postgresql-client

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install

# Return to root directory
cd ..

echo "Setup complete."
