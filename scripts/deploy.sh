#!/bin/bash

# Deployment script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Build the frontend
bash scripts/build.sh

# Transfer files to the server
# Replace <user>, <server>, and <path_to_remote_directory> with actual values
scp -r frontend/build <user>@<server>:<path_to_remote_directory>/frontend
scp -r backend <user>@<server>:<path_to_remote_directory>/backend

# SSH into the server and restart services
ssh <user>@<server> << 'ENDSSH'
cd <path_to_remote_directory>/backend
# Pull latest changes if using version control
# git pull origin main
npm install
pm restart
ENDSSH

echo "Deployment complete."
