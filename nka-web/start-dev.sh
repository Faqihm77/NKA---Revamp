#!/bin/bash
export PATH="/Users/ramadhanakhri/.nvm/versions/node/v22.16.0/bin:$PATH"
export NODE_PATH="/Users/ramadhanakhri/.nvm/versions/node/v22.16.0/lib/node_modules"
exec node node_modules/.bin/next dev
