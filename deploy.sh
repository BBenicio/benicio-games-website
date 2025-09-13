#!/bin/bash
echo "Cleaning up previous deploy"
rm -r ../build

echo "Copying build directory to target location"
cp -r build ../build

echo "Deploying to firebase"
cd ..
firebase deploy --only hosting