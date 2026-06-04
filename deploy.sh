#!/bin/bash
IMAGE_NAME=$1
PORT=$2
echo "Starting deployment..."
EXISTING_CONTAINER=$(docker ps -q --filter "ancestor=${IMAGE_NAME}")
if [ ! -z "$EXISTING_CONTAINER" ]; then
    echo "Stopping container"
fi
