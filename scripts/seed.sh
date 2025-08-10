#!/bin/bash

# Database seeding script

# Exit immediately if a command exits with a non-zero status
set -e

# Ensure the backend environment variables are set
source backend/.env

# Run seeding script
psql -h $DB_HOST -U $DB_USER -d $DB_NAME -f backend/seeds/seed.sql

echo "Database seeding complete."
