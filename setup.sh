#!/bin/bash

# Exit immediately if a command exits with a non-zero status.
set -e

echo "--- Installing Backend Dependencies ---"
# Navigate into the backend folder and install
cd backend
pnpm install
# Go back to the root
cd ..

echo ""
echo "--- Installing Frontend Dependencies ---"
# Navigate into the frontend folder and install
cd frontend
pnpm install
# Go back to the root
cd ..

echo ""
echo "✅ Setup complete!"
echo "You can now start the servers in separate terminals as described in README.md."
