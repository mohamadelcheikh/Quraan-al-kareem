#!/usr/bin/env sh

# abort on errors
set -e

# build
npm run build

# if you are deploying to a subdirectory
# git push -f git@github.com:<username>/<repo>.git main:gh-pages

# if you are deploying to https://<USERNAME>.github.io/<REPO>
git push -f https://github.com/mohamadelcheikh/Quraan-al-kareem.git main:gh-pages
