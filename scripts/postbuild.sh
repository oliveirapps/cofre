#!/bin/bash
set -eu

version="$(grep 'version' package.json | sed -E 's/[^0-9.]*([0-9.]*)[^0-9.]*/\1/')"
pages="$(ls --directory src/page/* | sed 's|src/page/||' | sed -r 's/([A-Z])/-\L\1/g' | sed 's/^-//')"

# recreate all pages based on home page to fix the bug that the router gets lost 
# when the user reloads a page different from home page
for page in $pages; do
  cp dist/index.html "dist/$page.html"
done

# copy package.json to dist to provide the version of the app at deploy.sh
cp package.json dist/

echo "Version $version builded"