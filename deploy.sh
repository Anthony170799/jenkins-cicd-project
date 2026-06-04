#!/bin/bash
IMAGE_NAME=$1
PORT=$2

echo "Starting deployment process for ${IMAGE_NAME}..."

# Check if a container is already running on the port and stop it
EXISTING_CONTAINER=$(docker ps -q --filter "ancestor=${IMAGE_NAME}")

if [ ! -z "$EXISTING_CONTAINER" ]; then
    echo "Stopping existing container: $EXISTING_CONTAINER"
    docker stop $EXISTING_CONTAINER
    docker rm $EXISTING_CONTAINER
fi

# Run the new container
echo "Starting new container on port ${PORT}..."
docker run -d -p ${PORT}:3000 ${IMAGE_NAME}

echo "Deployment successful!"
