#!/usr/bin/env bash

# 0. capturing arguments...
while getopts "v:" flag
do
    case "${flag}" in
        v) version=$OPTARG;;
    esac
done

echo "Version: $version";

# 4. Build image 
podman build . -t registry.gitlab.com/jonathasruiz1/watchdog:${version}-fe -f nginx_image/.docker/Dockerfile

# 4. Publish image 
podman push registry.gitlab.com/jonathasruiz1/watchdog:${version}-fe