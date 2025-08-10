#!/bin/bash

# Database migration script

# Exit immediately if a command exits with a non-zero status
set -e

# Ensure the backend environment variables are set
source backend/.env

# Run migrations
psql -h $DB_HOST -U $DB_USER -d $DB_NAME -f backend/migrations/migrate.sql

echo "Database migration complete."
