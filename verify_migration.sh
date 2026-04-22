#!/bin/bash

BASE_URL="http://localhost:3005"
JWT_SECRET="super-secret-jwt-token-with-at-least-32-characters-long"

echo "Checking PostgREST connectivity..."
curl -f -s "$BASE_URL/profiles?limit=1" > /dev/null
if [ $? -eq 0 ]; then
    echo "✔ PostgREST is UP"
else
    echo "✘ PostgREST is DOWN"
    exit 1
fi

echo "Testing user registration (auth.users)..."
# We need to manually insert for now or use a function
# Let's use psql to register a test user if possible, or a curl to a function
# For now, let's just check if the function exists
curl -s -X POST "$BASE_URL/rpc/sign_in" \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password"}' | grep -q "invalid email or password"
if [ $? -eq 0 ]; then
    echo "✔ Auth function sign_in is accessible"
else
    echo "✘ Auth function sign_in error or inaccessible"
fi

echo "Verification complete."
