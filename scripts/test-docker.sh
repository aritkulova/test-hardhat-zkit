#!/usr/bin/env bash

docker build -t test-hardhat-zkit --progress=plain .
docker run --rm test-hardhat-zkit test-local
