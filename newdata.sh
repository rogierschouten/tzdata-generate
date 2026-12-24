#!/bin/bash
set -euo pipefail

if [ $# -ne 1 ]; then
    echo "Please specify year+letter eg 2021b" >&2
    exit 1
fi

cd "$(dirname "$0")"
trap 'echo "newdata.sh FAILED at line $LINENO, the remaining steps were not run" >&2' ERR

git pull --rebase
npm install
# download before cleaning, so that a failed download leaves dist as it was
./download.sh "$1"
npm run clean
npm run build
node src/bump-version.js
