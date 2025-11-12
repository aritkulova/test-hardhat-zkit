#!/usr/bin/env bash

docker build -t test-hardhat-zkit --progress=plain .
docker run --rm -v $(pwd)/coverage:/test-hardhat-zkit/coverage test-hardhat-zkit coverage-local
