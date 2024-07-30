#!/bin/bash

export RCT_METRO_PORT=8081
cd "$(dirname "$0")/.."
exec yarn start
